# ARCHITECTURE.md — PyLab Editör Mimarisi (Faz 9)

Sıfır derleme, `file://` ve GitHub Pages alt yol (`./`) uyumlu PWA mimarisi:
- `index.html` (ana uygulama, HTML + CSS + JS)
- `manifest.json`, `sw.js`, `icons/` (`icon.svg`, `icon-192.png`, `icon-512.png`) — çevrimdışı PWA desteği
- `bridge/` (`server.js`, `package.json`, `README.md`) — isteğe bağlı SFTP/FTP & CORS köprü servisi

## VS Code Workbench Yerleşimi (`100dvh` / `100vh`)

```
┌──────────── Üst Başlık Çubuğu (36px: Marka · Komut Paleti · Çalıştır/İzle/Açıkla/Akış/Diff · 🔗 📄 ⛶ ? · 📲 · Motor Seçici)┐
│Etkinlik│ Kenar Çubuğu (255px)  │ Sekmeler (👋 Hoş Geldiniz · 🐍 dosya.py · 🐙 repo.py ● × +) + Ara/Kaydır/Yerleşim  │
│Çubuğu  │  📁 Gezgin (📦/📥 ZIP)│ Breadcrumbs (pylab-workspace / 🐙 owner/repo › dosya › class › def)              │
│ (48px) │  🔎 Tüm Dosyalarda Ara│ Editör + Sağ Kod Haritası (Canvas Minimap) / veya Hoş Geldiniz Ekranı            │
│ 📁 🔎  │  🧩 Şablon & Parçacık ├─────────────────────────── Sürüklenebilir Ayırıcı ───────────────────────────────┤
│ 🧩 📚  │  📚 Kütüphaneler      │ Panel (Varsayılan: Alt Panel ↔ Sağ Panel)                                        │
│ 🛡️ ☁️  │  🛡️ Güvenlik & Analiz │  🖥️ KONSOL · 🔎 İZLEYİCİ · 🐢 TURTLE · 📊 GRAFİK · 🔍 AÇIKLAMA · 🛡️ GÜVENLİK    │
│ 👋 ⚙️  │  ☁️ Uzak Erişim       │                                                                                  │
├────────┴───────────────────────┴──────────────────────────────────────────────────────────────────────────────────┤
│ VS Code Durum Çubuğu (24px: PyLab · ✖/⚠ · Yerleşim · Uzak │ Satır/Sütun · UTF-8 · Tema · ⚡ Çevrimdışı Hazır · Motor) │
└───────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

## Modül Haritası (`<script>` içi sırayla)

| Modül | Açıklama |
|---|---|
| `fstrFix`, `fstrFields`, `convert` | f-string → `.format()` uyumluluk katmanı (Skulpt 1.2.0) |
| `$`, `$$`, `esc`, `store`, `hl`, `THEMES`, `FONT_FAMILIES` | Yardımcılar, sözdizimi renklendirme, 12 VS Code teması, 4 yazı tipi |
| `PYLAB_MODULES`, `pylabSkulptRead`, `clearCachedUserModules` | **10 yerleşik saf Python 3 modülü** (`istatistik`, `matris`, `kripto`, `veriyapilari`, `json`, `grafik`, `siber`, `fizik`, `donusum`, `metin_analiz`) + çalışma alanı `.py` canlı `import` |
| **Hibrit Python Motoru (Skulpt 1.2.0 + Pyodide v0.27.5 WASM)** (`detectPyodidePackages`, `setEngineMode`, `ensurePyodide`, `ensurePyodidePackages`, `syncWorkspaceToPyodide`, `setupMatplotlibHook`, `runPyodide`) | `⚡ Otomatik` / `🐍 Skulpt (Hızlı)` / `🧪 Pyodide (Veri Bilimi)` yönlendirme; tembel CDN yükleme; `numpy`, `pandas`, `scipy`, `matplotlib`, `seaborn` (`micropip`), saf Python `numba` uyumluluk katmanı; `/home/pyodide/` çalışma alanı senkronizasyonu; `setStdout`/`setStderr` UTF-8 akışı |
| Grafik Köprüsü (`buildChartSvg`, `renderPyLabChart`, `renderPyLabPngChart`, `bindChartBridge`) | `grafik.py` için tema uyumlu SVG ve `matplotlib`/`seaborn` için yüksek DPI PNG grafikleri (`📊 GRAFİK`), `📥 SVG/PNG İndir` |
| Türkçe Hata Tercümanı (`translatePythonError`, `appendErrorCard`) | Konsolda **Ne oldu? / Nasıl düzeltirsin?** ve `↗ Satır N’e git` tanı kartı |
| `createCodeIDE`, `getModuleCompletions` | Akıllı Modül IntelliSense (`modul.` + takma ad + yerel modüller), parametre ipuçları, hata vurgusu, satır çoğaltma/taşıma |
| `WELCOME_ID`, Dosya Modeli (`origCode` takibi), Anahat & Breadcrumbs | Hoş Geldiniz ekranı, sekme/dosya yönetimi, uzak rozetler (`🐙`/`☁️`/`🖥️`), `origCode` bellek içi sürüm takibi |
| `analyzePython`, `computeHealthScore`, `applyQuickFix`, Minimap, Paylaşım (`#share=...`), PDF Raporu | Kod Sağlık Puanı, `<canvas>` kod haritası, Base64URL paylaşım, yazdırılabilir ödev raporu |
| **Saf JS ZIP Motoru** (`crc32`, `buildZipBlob`, `parseZipArrayBuffer`, `safeZipEntryName`, `#zipImportModal`) | Sıfır bağımlılıklı UTF-8 ZIP dışa/içe aktarma (Store + Deflate `DecompressionStream`), `../` path traversal koruması, 2 MB ve ikili dosya filtresi |
| Değişken İzleyici (`collectFuncLocals`, `validateTraceSyntax`, `runTrace`) | Skulpt 1.2.0 güvenli adım adım izleyici (**`locals()` yok**, `globals()` + `_pb_snap`/`_pb_rec`) |
| **☁️ Uzak Erişim**, **📚 Kütüphaneler**, **🔀 SVG Akış Şeması** | GitHub REST API v3, Bulut Linki, SFTP/FTP köprü istemcisi, 5 kategorili kütüphane gezgini, `#flowchartModal` |
| **⚖️ Yan Yana Diff Görüntüleyici** (`computeLineDiff`, `renderDiffView`, `#diffModal`) | LCS tabanlı satır farkı algoritması, `+X eklendi · -Y silindi` özeti, yeşil/kırmızı vurgular, `Sadece Değişiklikler` geçişi |
| **Çevrimdışı PWA** (`initPwa`, `updateNetStatus`, `sw.js`, `manifest.json`) | `file://` güvenli kayıt, `beforeinstallprompt` (`📲 Uygulamayı Kur`), ağ/çevrimdışı durum göstergesi (`#stNet`), yeni sürüm bandı (`#swUpdateBanner`) |
| **Projeksiyon & Sınıf Ekranı Kırılımları (`769px–1440px`, `:fullscreen`)** | `<= 1440px` (`1366×768` / %125–%150 DPI), `<= 1280px` (`1280×720`), `<= 1080px` (`1024×768` 4:3) ve `max-height: 760px` kırılımlarında kademeli başlık/durum çubuğu daraltma, yapışkan panel araçları (`.pacts`), sınırlı split pane (`min/max`), `100dvh` kaydırılabilir modallar ve `fullscreenchange` yenilemesi |
| **Mobil & Tablet Duyarlı Arayüz (`<= 768px` & `<= 420px`)** (`#mobileNav`, `#mobileKeys`, `#mobileMenuSheet`, `#sbBackdrop`, `bindViewportSync`) | Masaüstü/projeksiyondan ayrı kurallar: `overflow-x: clip` + `100dvh`, sabit alt gezinme çubuğu (`Kod / Çıktı / Dosyalar / Kütüphane / Menü`), kaydırılabilir Python hızlı tuş şeridi (`Tab : ( ) [ ] { } " ' = # _ ▶`), soldan açılır çekmece (`max-width: 86vw`), `visualViewport` sanal klavye uyumu (`mob-kb-open`), dokunmatik hedefler ve `calc(100vw - 16px)` modallar |
| **🏪 Proje & Eklenti Mağazası, Lisanslama & Şablon Paketleri** (`STORE_PROJECTS`, `STORE_PLUGINS`, `PYLAB_CHECKOUT_URL`, `validateProLicenseKey`, `detectWorkspacePyodidePackages`, `#storeModal`, `#licenseModal`, `#projInstallModal`) | WordPress tarzı aranabilir/filtrelenebilir mağaza; 6 çok dosyalı hazır Türkçe proje (3 Ücretsiz + 3 Pro, Skulpt & Pyodide); 2 çalışma alanı eklentisi (`auto-docstring`, `pro-pdf-cover`); tek tıkla proje önizleme & kurulum (Ekle / Yeni Alan); Shopier/Iyzico/LemonSqueezy ödeme kancası + deterministik sağlama & Demo anahtar (`PYLAB-PRO-2026-CMYO`); `.pylab-paket.json` dışa/içe aktarma; çok dosyalı özyinelemeli Pyodide paket algılaması |

## Service Worker Önbellek Stratejisi (`sw.js`)
- Önbellek: `pylab-editor-v10` (eski sürümler `activate` aşamasında temizlenir).
- Ön önbellek (install): `./`, `./index.html`, `./manifest.json`, `./icons/*` + en iyi çaba ile Skulpt 1.2.0 CDN dosyaları (`skulpt.min.js`, `skulpt-stdlib.js`).
- `index.html` / navigasyon: **Ağ öncelikli** (çevrimdışıysa önbellekten).
- Statik varlıklar & Skulpt CDN: **Önbellek öncelikli**.
- Asla önbelleğe alınmayanlar: `GET` dışı istekler, `api.github.com`, `raw.githubusercontent.com`, bulut paylaşım hostları, `pypi.org`, `files.pythonhosted.org`, `/pyodide/`, `/api/` ve `:8787` köprü istekleri.

## Kalıcı Veriler (`localStorage` & `sessionStorage`)
- **`localStorage` (yalnızca 13 izinli anahtar):** `pylab-files`, `pylab-theme`, `pylab-fs`, `pylab-font`, `pylab-wrap`, `pylab-minimap`, `pylab-welcome`, `pylab-student`, `pylab-layout`, `pylab-split`, `pylab-sidebar`, `pylab-plugins`, `pylab-license` (yalnızca durum bayrağı; ham lisans anahtarı saklanmaz).
- **`sessionStorage`:** `pylab-sess-gh-pat`.
- **Yalnızca RAM:** SSH/FTP parolaları, özel anahtarlar, köprü `sessionId`, `origCode` ve uzak dosya meta verileri.
