'use strict';

const CACHE_NAME = 'pylab-editor-v10';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js',
  'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    // Skulpt CDN dosyalarını en iyi çaba (best-effort) ile önbelleğe al
    await Promise.allSettled(
      CDN_ASSETS.map(async url => {
        try {
          const req = new Request(url, { mode: 'cors' });
          const res = await fetch(req);
          if (res && res.ok) await cache.put(url, res.clone());
        } catch (_) {
          try {
            const opaqueRes = await fetch(new Request(url, { mode: 'no-cors' }));
            if (opaqueRes) await cache.put(url, opaqueRes);
          } catch (__) {}
        }
      })
    );
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function shouldBypassCache(url) {
  const host = url.hostname.toLowerCase();
  if (
    host === 'api.github.com' ||
    host === 'raw.githubusercontent.com' ||
    host === 'gist.githubusercontent.com' ||
    host === 'drive.google.com' ||
    host === 'onedrive.live.com' ||
    host === '1drv.ms' ||
    host.endsWith('.sharepoint.com')
  ) {
    return true;
  }
  if (
    host === 'pypi.org' ||
    host === 'files.pythonhosted.org' ||
    url.pathname.includes('/pyodide/')
  ) {
    return true;
  }
  if (url.port === '8787' || url.pathname.startsWith('/api/')) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (shouldBypassCache(url)) return;

  const isHtmlNav = req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');
  if (isHtmlNav && url.origin === self.location.origin) {
    // Ağ öncelikli (güncellemeler hemen gelsin), çevrimdışıysa önbellekten
    event.respondWith((async () => {
      try {
        const netRes = await fetch(req);
        if (netRes && netRes.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', netRes.clone());
        }
        return netRes;
      } catch (_) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match('./index.html')) || (await cache.match('./')) || new Response('Çevrimdışı', { status: 503 });
      }
    })());
    return;
  }

  // Statik dosyalar ve Skulpt CDN: Önbellek öncelikli
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: false });
    if (cached) return cached;
    try {
      const netRes = await fetch(req);
      if (netRes && (netRes.ok || netRes.type === 'opaque')) {
        cache.put(req, netRes.clone());
      }
      return netRes;
    } catch (_) {
      return cached || new Response('', { status: 504 });
    }
  })());
});
