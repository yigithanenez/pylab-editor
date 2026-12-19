# ARCHITECTURE.md — PyLab Editör Mimarisi (Faz 7)

Sıfır derleme, `file://` ve GitHub Pages alt yol (`./`) uyumlu PWA mimarisi:
- `index.html` (ana uygulama, HTML + CSS + JS)
- `manifest.json`, `sw.js`, `icons/` (`icon.svg`, `icon-192.png`, `icon-512.png`) — çevrimdışı PWA desteği
- `bridge/` (`server.js`, `package.json`, `README.md`) — isteğe bağlı SFTP/FTP & CORS köprü servisi

## VS Code Workbench Yerleşimi (`100vh`)

```
┌──────────── Üst Başlık Çubuğu (36px: Marka · Komut Paleti · Çalıştır/İzle/Açıkla/Akış/Diff · 🔗 📄 ⛶ ? · 📲 · Motor)┐
│Etkinlik│ Kenar Çubuğu (255px)  │ Sekmeler (👋 Hoş Geldiniz · 🐍 dosya.py · 🐙 repo.py ● × +) + Ara/Kaydır/Yerleşim  │
│Çubuğu  │  📁 Gezgin (📦/📥 ZIP)│ Breadcrumbs (pylab-workspace / 🐙 owner/repo › dosya › class › def)              │
│ (48px) │  🔎 Tüm Dosyalarda Ara│ Editör + Sağ Kod Haritası (Canvas Minimap) / veya Hoş Geldiniz Ekranı            │
│ 📁 🔎  │  🧩 Şablon & Parçacık ├─────────────────────────── Sürüklenebilir Ayırıcı ───────────────────────────────┤
│ 🧩 📚  │  📚 Kütüphaneler      │ Panel (Varsayılan: Alt Panel ↔ Sağ Panel)                                        │
│ 🛡️ ☁️  │  🛡️ Güvenlik & Analiz │  🖥️ KONSOL · 🔎 İZLEYİCİ · 🐢 TURTLE · 📊 GRAFİK · 🔍 AÇIKLAMA · 🛡️ GÜVENLİK    │
│ 👋 ⚙️  │  ☁️ Uzak Erişim       │                                                                                  │
├────────┴───────────────────────┴──────────────────────────────────────────────────────────────────────────────────┤
│ VS Code Durum Çubuğu (24px: PyLab · ✖/⚠ · Yerleşim · Uzak │ Satır/Sütun · UTF-8 · Tema · ⚡ Çevrimdışı Hazır · Py3)│
└───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

## Modül Haritası (`<script>` içi sırayla)

| Modül | Açıklama |
|---|---|
| `fstrFix`, `fstrFields`, `convert` | f-string → `.format()` uyumluluk katmanı (Skulpt 1.2.0) |
| `$`, `$$`, `esc`, `store`, `hl`, `THEMES`, `FONT_FAMILIES` | Yardımcılar, sözdizimi renklendirme, 12 VS Code teması, 4 yazı tipi |
| `PYLAB_MODULES`, `pylabSkulptRead`, `clearCachedUserModules` | **10 yerleşik saf Python 3 modülü** (`istatistik`, `matris`, `kripto`, `veriyapilari`, `json`, `grafik`, `siber`, `fizik`, `donusum`, `metin_analiz`) + çalışma alanı `.py` canlı `import` |
| SVG Grafik Köprüsü (`buildChartSvg`, `renderPyLabChart`, `bindChartBridge`) | `grafik.py` için tema uyumlu SVG sütun/çizgi/pasta grafikleri ve `📥 SVG İndir` |
| Türkçe Hata Tercümanı (`translatePythonError`, `appendErrorCard`) | Konsolda **Ne oldu? / Nasıl düzeltirsin?** ve `↗ Satır N’e git` tanı kartı |
| `createCodeIDE`, `getModuleCompletions` | Akıllı Modül IntelliSense (`modul.` + takma ad + yerel modüller), parametre ipuçları, hata vurgusu, satır çoğaltma/taşıma |
| `WELCOME_ID`, Dosya Modeli (`origCode` takibi), Anahat & Breadcrumbs | Hoş Geldiniz ekranı, sekme/dosya yönetimi, uzak rozetler (`🐙`/`☁️`/`🖥️`), `origCode` bellek içi sürüm takibi |
| `analyzePython`, `computeHealthScore`, `applyQuickFix`, Minimap, Paylaşım (`#share=...`), PDF Raporu | Kod Sağlık Puanı, `<canvas>` kod haritası, Base64URL paylaşım, yazdırılabilir ödev raporu |
| **Saf JS ZIP Motoru** (`crc32`, `buildZipBlob`, `parseZipArrayBuffer`, `safeZipEntryName`, `#zipImportModal`) | Sıfır bağımlılıklı UTF-8 ZIP dışa/içe aktarma (Store + Deflate `DecompressionStream`), `../` path traversal koruması, 2 MB ve ikili dosya filtresi |
| Değişken İzleyici (`collectFuncLocals`, `validateTraceSyntax`, `runTrace`) | Skulpt 1.2.0 güvenli adım adım izleyici (**`locals()` yok**, `globals()` + `_pb_snap`/`_pb_rec`) |
| **☁️ Uzak Erişim**, **📚 Kütüphaneler**, **🔀 SVG Akış Şeması** | GitHub REST API v3, Bulut Linki, SFTP/FTP köprü istemcisi, 5 kategorili kütüphane gezgini, `#flowchartModal` |
| **⚖️ Yan Yana Diff Görüntüleyici** (`computeLineDiff`, `renderDiffView`, `#diffModal`) | LCS tabanlı satır farkı algoritması, `+X eklendi · -Y silindi` özeti, yeşil/kırmızı vurgular, `Sadece Değişiklikler` geçişi |
| **Çevrimdışı PWA** (`initPwa`, `updateNetStatus`, `sw.js`, `manifest.json`) | `file://` güvenli kayıt, `beforeinstallprompt` (`📲 Uygulamayı Kur`), ağ/çevrimdışı durum göstergesi (`#stNet`), yeni sürüm bandı (`#swUpdateBanner`) |

## Service Worker Önbellek Stratejisi (`sw.js`)
- Önbellek: `pylab-editor-v7` (eski sürümler `activate` aşamasında temizlenir).
- Ön önbellek (install): `./`, `./index.html`, `./manifest.json`, `./icons/*` + en iyi çaba ile Skulpt 1.2.0 CDN dosyaları (`skulpt.min.js`, `skulpt-stdlib.js`).
- `index.html` / navigasyon: **Ağ öncelikli** (çevrimdışıysa önbellekten).
- Statik varlıklar & CDN: **Önbellek öncelikli**.
- Asla önbelleğe alınmayanlar: `GET` dışı istekler, `api.github.com`, `raw.githubusercontent.com`, bulut paylaşım hostları, `/api/` ve `:8787` köprü istekleri.

## Kalıcı Veriler (`localStorage` & `sessionStorage`)
- **`localStorage` (yalnızca 11 izinli anahtar):** `pylab-files`, `pylab-theme`, `pylab-fs`, `pylab-font`, `pylab-wrap`, `pylab-minimap`, `pylab-welcome`, `pylab-student`, `pylab-layout`, `pylab-split`, `pylab-sidebar`.
- **`sessionStorage`:** `pylab-sess-gh-pat`.
- **Yalnızca RAM:** SSH/FTP parolaları, özel anahtarlar, köprü `sessionId`, `origCode` ve uzak dosya meta verileri.
