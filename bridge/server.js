'use strict';

const crypto = require('crypto');
const dns = require('dns').promises;
const net = require('net');
const path = require('path');
const express = require('express');
const cors = require('cors');
const SftpClient = require('ssh2-sftp-client');
const ftp = require('basic-ftp');

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 8787;
const VERSION = '1.0.0';
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const IDLE_TTL_MS = 15 * 60 * 1000; // 15 dakika
const RATE_WINDOW_MS = 60 * 1000; // 1 dakika
const RATE_LIMIT_MAX = Math.max(1, Number(process.env.RATE_LIMIT_MAX) || 60);
const FETCH_TIMEOUT_MS = 12000;
const MAX_REDIRECTS = 5;

const DEFAULT_ORIGIN_PATTERNS = [
  'http://localhost:*',
  'https://localhost:*',
  'http://127.0.0.1:*',
  'https://127.0.0.1:*',
  'http://localhost',
  'https://localhost',
  'http://127.0.0.1',
  'https://127.0.0.1',
  'null',
  'https://yigithanenez.github.io'
];

function getAllowedOriginPatterns() {
  const raw = process.env.ALLOWED_ORIGINS;
  if (!raw || !raw.trim()) return DEFAULT_ORIGIN_PATTERNS;
  return raw.split(',').map(s => s.trim()).filter(Boolean);
}

function isAllowedOrigin(origin) {
  if (!origin) return true; // Doğrudan curl/CLI istekleri
  const patterns = getAllowedOriginPatterns();
  for (const pat of patterns) {
    if (pat === origin) return true;
    if (pat.endsWith(':*')) {
      const prefix = pat.slice(0, -1); // "http://localhost:"
      if (origin.startsWith(prefix)) {
        const portPart = origin.slice(prefix.length);
        if (/^\d{1,5}$/.test(portPart)) return true;
      }
    }
  }
  return false;
}

/* ==================== SSRF Koruması ==================== */
function parseIpv4ToInt(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d{1,3}$/.test(p)) return null;
    const n = Number(p);
    if (n < 0 || n > 255) return null;
    num = ((num << 8) | n) >>> 0;
  }
  return num;
}

function isPrivateIpv4(ip) {
  const n = parseIpv4ToInt(ip);
  if (n === null) return true;
  const inRange = (base, maskBits) => {
    const mask = maskBits === 0 ? 0 : (0xffffffff << (32 - maskBits)) >>> 0;
    return (n & mask) === (parseIpv4ToInt(base) & mask);
  };
  return (
    inRange('0.0.0.0', 8) ||
    inRange('10.0.0.0', 8) ||
    inRange('100.64.0.0', 10) ||
    inRange('127.0.0.0', 8) ||
    inRange('169.254.0.0', 16) ||
    inRange('172.16.0.0', 12) ||
    inRange('192.0.0.0', 24) ||
    inRange('192.0.2.0', 24) ||
    inRange('192.168.0.0', 16) ||
    inRange('198.18.0.0', 15) ||
    inRange('224.0.0.0', 4) ||
    inRange('240.0.0.0', 4)
  );
}

function expandIpv6(raw) {
  let ip = raw.toLowerCase();
  if (ip.includes('%')) ip = ip.split('%')[0];
  const lastColon = ip.lastIndexOf(':');
  if (ip.includes('.')) {
    const v4 = ip.slice(lastColon + 1);
    const v4Int = parseIpv4ToInt(v4);
    if (v4Int === null) return null;
    const hi = ((v4Int >>> 16) & 0xffff).toString(16);
    const lo = (v4Int & 0xffff).toString(16);
    ip = ip.slice(0, lastColon + 1) + hi + ':' + lo;
  }
  const halves = ip.split('::');
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(':') : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const missing = 8 - (left.length + right.length);
  if (missing < 0) return null;
  const full = halves.length === 2 ? [...left, ...Array(missing).fill('0'), ...right] : left;
  if (full.length !== 8) return null;
  return full.map(g => g.padStart(4, '0'));
}

function isPrivateOrReservedIp(ip) {
  const clean = String(ip || '').trim().replace(/^\[|\]$/g, '');
  const fam = net.isIP(clean);
  if (fam === 4) return isPrivateIpv4(clean);
  if (fam === 6) {
    const groups = expandIpv6(clean);
    if (!groups) return true;
    const joined = groups.join(':');
    // :: (unspecified) ve ::1 (loopback)
    if (joined === '0000:0000:0000:0000:0000:0000:0000:0000') return true;
    if (joined === '0000:0000:0000:0000:0000:0000:0000:0001') return true;
    // IPv4-mapped ::ffff:x.x.x.x
    const isV4Mapped =
      groups[0] === '0000' && groups[1] === '0000' && groups[2] === '0000' &&
      groups[3] === '0000' && groups[4] === '0000' && groups[5] === 'ffff';
    if (isV4Mapped) {
      const hi = parseInt(groups[6], 16);
      const lo = parseInt(groups[7], 16);
      const v4 = `${(hi >>> 8) & 0xff}.${hi & 0xff}.${(lo >>> 8) & 0xff}.${lo & 0xff}`;
      return isPrivateIpv4(v4);
    }
    // IPv4-compatible ::x.x.x.x
    const isV4Compat =
      groups[0] === '0000' && groups[1] === '0000' && groups[2] === '0000' &&
      groups[3] === '0000' && groups[4] === '0000' && groups[5] === '0000';
    if (isV4Compat) return true;

    const first = parseInt(groups[0], 16);
    if ((first & 0xfe00) === 0xfc00) return true; // fc00::/7 Unique Local
    if ((first & 0xffc0) === 0xfe80) return true; // fe80::/10 Link-Local
    if ((first & 0xff00) === 0xff00) return true; // ff00::/8 Multicast
    return false;
  }
  return true;
}

async function validatePublicUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch {
    throw new Error('SSRF_INVALID_URL');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('SSRF_SCHEME_BLOCKED');
  }
  if (parsed.username || parsed.password) {
    throw new Error('SSRF_CREDENTIALS_BLOCKED');
  }

  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!hostname) throw new Error('SSRF_INVALID_URL');
  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal') ||
    hostname === '0.0.0.0' ||
    hostname === '::1'
  ) {
    throw new Error('SSRF_HOST_BLOCKED');
  }

  if (net.isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error('SSRF_HOST_BLOCKED');
    }
    return parsed.toString();
  }

  let records;
  try {
    records = await dns.lookup(hostname, { all: true, verbatim: true });
  } catch {
    throw new Error('DNS_FAILED');
  }
  if (!records || !records.length) {
    throw new Error('DNS_FAILED');
  }
  for (const rec of records) {
    if (isPrivateOrReservedIp(rec.address)) {
      throw new Error('SSRF_HOST_BLOCKED');
    }
  }
  return parsed.toString();
}

/* ==================== Hata Temizleme (Stack Sızdırma Yok) ==================== */
function sanitizeError(err, fallback = 'İşlem sırasında bir hata oluştu.') {
  const code = err && (err.code || err.message || '');
  const msg = String((err && err.message) || '');

  if (code === 'SSRF_INVALID_URL') return 'Geçersiz URL biçimi.';
  if (code === 'SSRF_SCHEME_BLOCKED') return 'Yalnızca HTTP ve HTTPS bağlantıları desteklenir.';
  if (code === 'SSRF_CREDENTIALS_BLOCKED') return 'URL içinde kullanıcı adı veya parola bulunamaz.';
  if (code === 'SSRF_HOST_BLOCKED') return 'Güvenlik politikası gereği yerel veya özel ağ adreslerine erişim engellendi.';
  if (code === 'DNS_FAILED') return 'Alan adı çözümlenemedi. Bağlantıyı ve adresi kontrol edin.';
  if (code === 'FILE_TOO_LARGE' || /FILE_TOO_LARGE/.test(msg)) return 'Dosya boyutu 2 MB güvenlik sınırını aşıyor.';
  if (code === 'BINARY_FILE') return 'İkili (binary) dosyalar düzenleyicide açılamaz.';
  if (code === 'TOO_MANY_REDIRECTS') return 'Çok fazla yönlendirme (redirect) algılandı.';

  if (err && err.code === 'ECONNREFUSED') return 'Uzak sunucu bağlantıyı reddetti (Host ve Port bilgisini kontrol edin).';
  if (err && (err.code === 'ENOTFOUND' || err.code === 'EAI_AGAIN')) return 'Sunucu adresi bulunamadı (Host bilgisini kontrol edin).';
  if (err && (err.code === 'ETIMEDOUT' || err.name === 'TimeoutError' || err.name === 'AbortError')) return 'Bağlantı zaman aşımına uğradı.';
  if (/All configured authentication methods failed|Authentication failed|permission denied/i.test(msg)) {
    return 'Kimlik doğrulama başarısız (kullanıcı adı, parola veya SSH anahtarını kontrol edin).';
  }
  if (err && err.code === 530 || /530\s/.test(msg)) return 'FTP giriş başarısız (kullanıcı adı veya parola hatalı).';
  if (err && err.code === 550 || /No such file|not exist/i.test(msg)) return 'Uzak dosya veya dizin bulunamadı.';
  if (err && err.code === 553 || /Permission denied/i.test(msg)) return 'Bu dosya veya dizin için erişim izni yok.';
  if (/Cannot parse privateKey|Unsupported key format/i.test(msg)) return 'SSH özel anahtarı geçersiz veya desteklenmeyen biçimde.';
  return fallback;
}

/* ==================== Oturum Yönetimi (Sadece RAM) ==================== */
const sessions = new Map();

async function closeSessionClient(session) {
  if (!session || session.closed) return;
  session.closed = true;
  try {
    if (session.protocol === 'sftp') {
      await session.client.end();
    } else if (session.protocol === 'ftp') {
      session.client.close();
    }
  } catch (_) {
    // Kapatma hatası sessizce yoksayılır
  }
}

async function destroySession(sessionId) {
  const session = sessions.get(sessionId);
  if (!session) return false;
  sessions.delete(sessionId);
  await closeSessionClient(session);
  return true;
}

function getActiveSession(sessionId) {
  if (typeof sessionId !== 'string' || !/^[a-f0-9]{64}$/.test(sessionId)) return null;
  const session = sessions.get(sessionId);
  if (!session || session.closed) return null;
  if (Date.now() - session.lastAccess > IDLE_TTL_MS) {
    sessions.delete(sessionId);
    closeSessionClient(session);
    return null;
  }
  session.lastAccess = Date.now();
  return session;
}

function runSerialized(session, fn) {
  const next = session.queue.then(fn, fn);
  session.queue = next.catch(() => {});
  return next;
}

const sessionSweepTimer = setInterval(() => {
  const now = Date.now();
  for (const [id, session] of sessions.entries()) {
    if (now - session.lastAccess > IDLE_TTL_MS) {
      sessions.delete(id);
      closeSessionClient(session);
    }
  }
}, 60 * 1000);
sessionSweepTimer.unref();

/* ==================== Basit Bellek İçi Hız Sınırlayıcı ==================== */
const rateBuckets = new Map();

const rateSweepTimer = setInterval(() => {
  const now = Date.now();
  for (const [ip, bucket] of rateBuckets.entries()) {
    if (now >= bucket.resetAt) rateBuckets.delete(ip);
  }
}, 60 * 1000);
rateSweepTimer.unref();

function rateLimiter(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  let bucket = rateBuckets.get(ip);
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + RATE_WINDOW_MS };
    rateBuckets.set(ip, bucket);
  }
  bucket.count += 1;
  if (bucket.count > RATE_LIMIT_MAX) {
    return res.status(429).json({
      ok: false,
      error: 'Çok fazla istek gönderildi. Lütfen kısa bir süre bekleyin.'
    });
  }
  return next();
}

function normalizeRemotePath(p) {
  const raw = String(p || '/').trim() || '/';
  const unified = raw.replace(/\\/g, '/');
  const norm = path.posix.normalize(unified.startsWith('/') ? unified : '/' + unified);
  return norm || '/';
}

function filenameFromUrl(urlStr, contentDisposition) {
  if (contentDisposition) {
    const mStar = contentDisposition.match(/filename\*\s*=\s*UTF-8''([^;\r\n]+)/i);
    if (mStar) {
      try {
        return decodeURIComponent(mStar[1].trim().replace(/^["']|["']$/g, ''));
      } catch (_) {}
    }
    const m = contentDisposition.match(/filename\s*=\s*"?([^";\r\n]+)"?/i);
    if (m) return m[1].trim();
  }
  try {
    const u = new URL(urlStr);
    const base = path.posix.basename(u.pathname || '');
    if (base && base !== '/' && !/^uc$/i.test(base)) {
      return decodeURIComponent(base);
    }
  } catch (_) {}
  return 'bulut_dosya.py';
}

/* ==================== Express Uygulaması ==================== */
const app = express();
app.disable('x-powered-by');

// Güvenlik başlıkları
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cache-Control', 'no-store');
  next();
});

// CORS kontrolü
const corsOptions = {
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) return callback(null, true);
    const err = new Error('ORIGIN_BLOCKED');
    err.status = 403;
    return callback(err);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
  maxAge: 600
};
app.use(cors(corsOptions));

app.use(rateLimiter);
app.use(express.json({ limit: '3mb' }));

/* ---------- GET /api/health ---------- */
app.get('/api/health', (req, res) => {
  res.json({ ok: true, version: VERSION });
});

/* ---------- POST /api/connect ---------- */
app.post('/api/connect', async (req, res) => {
  const body = req.body || {};
  const protocol = String(body.protocol || 'sftp').toLowerCase();
  const host = String(body.host || '').trim();
  const username = String(body.username || '').trim();
  const password = typeof body.password === 'string' ? body.password : '';
  const privateKey = typeof body.privateKey === 'string' ? body.privateKey : '';
  const secure = !!body.secure;
  const defaultPort = protocol === 'ftp' ? 21 : 22;
  const port = Number(body.port) || defaultPort;

  if (protocol !== 'sftp' && protocol !== 'ftp') {
    return res.status(400).json({ ok: false, error: 'Desteklenmeyen protokol (sftp veya ftp seçin).' });
  }
  if (!host || host.length > 255) {
    return res.status(400).json({ ok: false, error: 'Geçerli bir sunucu adresi (Host) girin.' });
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return res.status(400).json({ ok: false, error: 'Geçerli bir port numarası (1-65535) girin.' });
  }
  if (!username) {
    return res.status(400).json({ ok: false, error: 'Kullanıcı adı zorunludur.' });
  }
  if (protocol === 'sftp' && !password && !privateKey) {
    return res.status(400).json({ ok: false, error: 'SFTP için parola veya SSH özel anahtarı girin.' });
  }

  let client = null;
  try {
    if (protocol === 'sftp') {
      client = new SftpClient();
      const opts = {
        host,
        port,
        username,
        readyTimeout: 12000
      };
      if (privateKey.trim()) {
        opts.privateKey = privateKey;
        if (password) opts.passphrase = password;
      } else {
        opts.password = password;
      }
      await client.connect(opts);
    } else {
      client = new ftp.Client(12000);
      client.ftp.verbose = false;
      await client.access({
        host,
        port,
        user: username,
        password,
        secure
      });
    }

    const sessionId = crypto.randomBytes(32).toString('hex');
    sessions.set(sessionId, {
      protocol,
      host,
      port,
      client,
      lastAccess: Date.now(),
      closed: false,
      queue: Promise.resolve()
    });

    return res.json({ ok: true, sessionId, protocol, host, port });
  } catch (err) {
    if (client) {
      try {
        if (protocol === 'sftp') await client.end();
        else client.close();
      } catch (_) {}
    }
    return res.status(400).json({
      ok: false,
      error: sanitizeError(err, 'Uzak sunucuya bağlanılamadı.')
    });
  }
});

/* ---------- POST /api/list ---------- */
app.post('/api/list', async (req, res) => {
  const { sessionId, path: reqPath } = req.body || {};
  const session = getActiveSession(sessionId);
  if (!session) {
    return res.status(401).json({ ok: false, error: 'Oturum bulunamadı veya süresi doldu. Lütfen yeniden bağlanın.' });
  }
  const target = normalizeRemotePath(reqPath);
  try {
    const entries = await runSerialized(session, async () => {
      if (session.protocol === 'sftp') {
        const list = await session.client.list(target);
        return list.map(item => ({
          name: item.name,
          type: item.type === 'd' ? 'dir' : 'file',
          size: Number(item.size) || 0,
          modifyTime: item.modifyTime || null
        }));
      } else {
        const list = await session.client.list(target);
        return list.map(item => ({
          name: item.name,
          type: item.type === 2 ? 'dir' : 'file',
          size: Number(item.size) || 0,
          modifyTime: item.modifiedAt ? item.modifiedAt.getTime() : null
        }));
      }
    });
    entries.sort((a, b) => {
      if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name, 'tr');
    });
    return res.json({ ok: true, path: target, entries });
  } catch (err) {
    return res.status(400).json({
      ok: false,
      error: sanitizeError(err, 'Dizin içeriği listelenemedi.')
    });
  }
});

/* ---------- POST /api/read ---------- */
app.post('/api/read', async (req, res) => {
  const { sessionId, path: reqPath } = req.body || {};
  const session = getActiveSession(sessionId);
  if (!session) {
    return res.status(401).json({ ok: false, error: 'Oturum bulunamadı veya süresi doldu. Lütfen yeniden bağlanın.' });
  }
  const target = normalizeRemotePath(reqPath);
  try {
    const result = await runSerialized(session, async () => {
      let buf;
      if (session.protocol === 'sftp') {
        const stat = await session.client.stat(target);
        if (stat && Number(stat.size) > MAX_FILE_BYTES) {
          throw new Error('FILE_TOO_LARGE');
        }
        const data = await session.client.get(target);
        buf = Buffer.isBuffer(data) ? data : Buffer.from(data);
      } else {
        const { Writable } = require('stream');
        const chunks = [];
        let total = 0;
        const sink = new Writable({
          write(chunk, enc, cb) {
            total += chunk.length;
            if (total > MAX_FILE_BYTES) {
              return cb(new Error('FILE_TOO_LARGE'));
            }
            chunks.push(chunk);
            return cb();
          }
        });
        await session.client.downloadTo(sink, target);
        buf = Buffer.concat(chunks);
      }

      if (buf.length > MAX_FILE_BYTES) throw new Error('FILE_TOO_LARGE');
      if (buf.includes(0)) throw new Error('BINARY_FILE');
      return { content: buf.toString('utf8'), size: buf.length };
    });

    return res.json({ ok: true, path: target, content: result.content, size: result.size });
  } catch (err) {
    return res.status(400).json({
      ok: false,
      error: sanitizeError(err, 'Uzak dosya okunamadı.')
    });
  }
});

/* ---------- POST /api/write ---------- */
app.post('/api/write', async (req, res) => {
  const { sessionId, path: reqPath, content } = req.body || {};
  const session = getActiveSession(sessionId);
  if (!session) {
    return res.status(401).json({ ok: false, error: 'Oturum bulunamadı veya süresi doldu. Lütfen yeniden bağlanın.' });
  }
  if (typeof content !== 'string') {
    return res.status(400).json({ ok: false, error: 'Kaydedilecek dosya içeriği geçersiz.' });
  }
  const buf = Buffer.from(content, 'utf8');
  if (buf.length > MAX_FILE_BYTES) {
    return res.status(413).json({ ok: false, error: 'Dosya boyutu 2 MB güvenlik sınırını aşıyor.' });
  }
  const target = normalizeRemotePath(reqPath);
  try {
    await runSerialized(session, async () => {
      if (session.protocol === 'sftp') {
        await session.client.put(buf, target);
      } else {
        const { Readable } = require('stream');
        await session.client.uploadFrom(Readable.from([buf]), target);
      }
    });
    return res.json({ ok: true, path: target, bytes: buf.length });
  } catch (err) {
    return res.status(400).json({
      ok: false,
      error: sanitizeError(err, 'Dosya uzak sunucuya yazılamadı.')
    });
  }
});

/* ---------- POST /api/disconnect ---------- */
app.post('/api/disconnect', async (req, res) => {
  const { sessionId } = req.body || {};
  if (typeof sessionId === 'string' && sessionId) {
    await destroySession(sessionId);
  }
  return res.json({ ok: true });
});

/* ---------- POST /api/fetch-url (SSRF Korumalı CORS Yardımcısı) ---------- */
app.post('/api/fetch-url', async (req, res) => {
  const rawUrl = req.body && req.body.url;
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return res.status(400).json({ ok: false, error: 'Geçerli bir URL girin.' });
  }

  try {
    let currentUrl = await validatePublicUrl(rawUrl);
    let response = null;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      response = await fetch(currentUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: {
          'User-Agent': 'PyLab-Editor-Bridge/1.0'
        }
      });

      if (response.status >= 300 && response.status < 400) {
        const loc = response.headers.get('location');
        if (!loc) break;
        if (hop === MAX_REDIRECTS) throw new Error('TOO_MANY_REDIRECTS');
        const nextUrl = new URL(loc, currentUrl).toString();
        currentUrl = await validatePublicUrl(nextUrl);
        continue;
      }
      break;
    }

    if (!response || !response.ok) {
      const code = response ? response.status : 0;
      return res.status(502).json({
        ok: false,
        error: `Uzak kaynak yanıt vermedi (HTTP ${code}). Dosyanın herkese açık olduğundan emin olun.`
      });
    }

    const declaredLen = Number(response.headers.get('content-length') || 0);
    if (declaredLen > MAX_FILE_BYTES) {
      throw new Error('FILE_TOO_LARGE');
    }

    const chunks = [];
    let total = 0;
    if (response.body) {
      const reader = response.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_FILE_BYTES) {
          await reader.cancel().catch(() => {});
          throw new Error('FILE_TOO_LARGE');
        }
        chunks.push(Buffer.from(value));
      }
    }

    const buf = Buffer.concat(chunks);
    const contentType = response.headers.get('content-type') || 'text/plain';
    const contentDisposition = response.headers.get('content-disposition') || '';
    const filename = filenameFromUrl(currentUrl, contentDisposition);

    return res.json({
      ok: true,
      url: currentUrl,
      contentType,
      filename,
      content: buf.toString('utf8')
    });
  } catch (err) {
    const status = err && err.message === 'FILE_TOO_LARGE' ? 413 : 400;
    return res.status(status).json({
      ok: false,
      error: sanitizeError(err, 'Bağlantı içeriği alınamadı.')
    });
  }
});

/* ---------- Hata Yakalayıcı ---------- */
app.use((err, req, res, next) => {
  if (err && err.message === 'ORIGIN_BLOCKED') {
    return res.status(403).json({ ok: false, error: 'İzin verilmeyen kaynak (Origin).' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, error: 'İstek boyutu güvenlik sınırını aşıyor.' });
  }
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ ok: false, error: 'Geçersiz JSON isteği.' });
  }
  return res.status(500).json({ ok: false, error: 'Sunucu hatası oluştu.' });
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`PyLab Uzak Erişim Köprüsü v${VERSION} çalışıyor: http://${HOST}:${PORT}`);
  });
}

module.exports = {
  app,
  isPrivateOrReservedIp,
  validatePublicUrl,
  isAllowedOrigin
};
