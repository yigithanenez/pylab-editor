# CHANGELOG.md

## 2026-12-25 (Hata düzeltmesi — Dosya yeniden adlandırma)
- Açık bir dosyada `✎`, çift tık veya `F2` ile yeniden adlandırma başlatıldığında ad kutusunun anında kapanması giderildi. Kutu artık yalnızca işlemin başlatıldığı yerde (sekme veya dosya listesi) açılır.
- Yeni adın sayfa yenilenince kaybolması giderildi: açılışta `saveAll()`, dosyalar yüklenmeden çalışıp `pylab-files` kaydını boş listeyle eziyordu (`filesLoaded` koruması).
- GitHub'dan açılan dosyanın yeni adı artık depoya da yansır: Commit & Push, eski yolu silip yeni yolu ekleyen tek bir commit oluşturur (Git Data API). Uzantı korunur; dosya uzakta değişmişse veya yeni ad depoda varsa işlem yapılmaz.

## 2026-12-22 (Faz 9.1 — Projeksiyon / Tam Ekran Çözünürlük Uyumu & Ayrı Mobil Duyarlılık Kuralları)
- **Projeksiyon & Sınıf Ekranı Kırılımları (`1920×1080` @ %125–%150 DPI, `1366×768`, `1280×720`, `1024×768`, `:fullscreen` / F11):**
  - `html, body` ve `:fullscreen` için `100dvh` + `overflow-x: clip` kök kabuk koruması eklendi; `zoom` hilesi kullanılmadan imleç, IntelliSense ve akış şeması koordinatları korundu.
  - Üst başlık çubuğu (`.titlebar`) `<= 1440px`, `<= 1280px`, `<= 1080px` (4:3 `1024×768` dahil) ve `<= 900px` kırılımlarında aşamalı olarak daraltılarak düğme taşması/kesilmesi giderildi.
  - Kenar çubuğu (`.sidebar`), etkinlik çubuğu (`.actbar` dikey taşma korumalı), minimap, alt/sağ panel (`.panel` `min/max` sınırları), panel sekme eylem düğmeleri (`.pacts` yapışkan/`sticky`), Turtle (`#stageK`), Grafik (`#chartOut`), durum çubuğu (`.st-low` / `.st-med` öncelikli gizleme) ve tüm modallar (`calc(100dvh - 28px)` + kaydırılabilir gövde) kısa ekranlarda (`max-height: 760px` dahil) tam oturacak şekilde düzenlendi.
  - `fullscreenchange` ve `resize` olaylarında editör/minimap otomatik yenilenir.
- **Ayrı Mobil Uyum Kuralları (`<= 768px` ve `390×844` / `<= 420px`):**
  - Masaüstü/projeksiyon kırılımlarından tamamen ayrı `@media (max-width:768px)` ve `@media (max-width:420px)` kuralları güncellendi (`isMobileView` `<= 768px` ile hizalandı).
  - `overflow-x: clip` + `100dvh` ile `#chartOut`, `#stageK`, sekme çubuğu, editör ve modallarda yatay taşma önlendi; dokunmatik hedef yükseklikleri (`36px–48px`) ve dosya satırı eylemleri mobil için optimize edildi.
  - Sanal klavye desteği (`visualViewport` → `body.mob-kb-open` ve `max-height: 520px`): klavye açıldığında alt gezinme çubuğu gizlenerek `#mobileKeys` (yapışkan `▶` Çalıştır dahil) erişilebilir tutulur ve açık modallar kaydırılabilir kalır.
- **Service Worker (`sw.js` v10):** Önbellek sürümü `pylab-editor-v10` olarak yükseltildi; masaüstü ve mobil istemciler güncel CSS/JS dosyasını hemen alır.
- **Doğrulama:** Statik kontroller (`index.html`, `sw.js`, `bridge/server.js` sözdizimi, `manifest.json` + 3 ikon, 288 DOM ID, `locals(` = 0, izinli `pylab-*` `localStorage` anahtarları, `fstrFix` koruması) geçti.

## 2026-12-20 (Faz 9 — WordPress Tarzı Proje & Eklenti Mağazası (`🏪 Mağaza`) & Pro Lisanslama)
- **`🏪 Proje & Eklenti Mağazası` (`#storeModal`):** Etkinlik çubuğu (`#storeActBtn`), mobil `#mobileMenuSheet`, Hoş Geldiniz ekranı ve Komut Paleti (`Ctrl+Shift+P`) üzerinden açılan canlı aramalı, 7 filtre haplı (`Tümü`, `🆓 Ücretsiz`, `⭐ Pro`, `📊 Veri Bilimi`, `🛡️ Siber Güvenlik`, `🎓 Otomasyon & Ders`, `🔌 Eklentiler`) mağaza eklendi.
- **6 Çok Dosyalı Hazır Türkçe Proje (17 `.py` dosyası):** `🎓 Öğrenci Not & Karne Otomasyonu`, `🛡️ Siber Güvenlik Araç Seti`, `📊 Satış & Veri Analizi Paneli` (Ücretsiz) ve `📈 Bilimsel İstatistik & Regresyon Laboratuvarı`, `🧮 Gelişmiş Matris & Fizik Simülatörü`, `⚡ Yüksek Performanslı Monte Carlo & Numba Paketi` (Pro). Tüm 17 dosya Python 3 `compile()` ve `analyzePython()` (100/100 A+) kontrollerinden geçti.
- **Çok Dosyalı Pyodide Algılaması (`detectWorkspacePyodidePackages`):** Giriş dosyasının çağırdığı yerel çalışma alanı `.py` modüllerindeki veri bilimi paketleri özyinelemeli olarak tespit edilip otomatik Pyodide’a yönlendirilir.
- **2 Çalışma Alanı Eklentisi (`pylab-plugins`):** `📝 Otomatik Docstring & Yorum Eklentisi` (Ücretsiz; sekme çubuğu `📝` düğmesi + yeni dosya başlığı) ve `🎨 Özel PDF Kurumsal Kapak Eklentisi` (Pro; kurumsal teslim kapağı, çoklu dosya envanteri ve eğitmen onay kutusu).
- **Önizleme, Tek Tık Kurulum & Özel Paketler:** Mağaza içi dosya sekmeli kod önizleme, `#projInstallModal` (`➕ Mevcut dosyalara ekle` / `🚀 Yeni çalışma alanı olarak aç`) ve `.pylab-paket.json` dışa/içe aktarma eklendi.
- **Pro Lisanslama & Ödeme Kancası (`#licenseModal`):** Yapılandırılabilir `PYLAB_CHECKOUT_URL` sabiti, deterministik sağlama doğrulaması (`PYLAB-PRO-XXXX-XXXX`), **`🧪 Demo Pro Anahtarı Dene`** (`PYLAB-PRO-2026-CMYO`), `Ücretsiz Plana Dön` ve ham anahtarı saklamayan `pylab-license` bayrağı eklendi.
- **Service Worker (`sw.js` v9) & Mobil Uyum:** Önbellek `pylab-editor-v9` sürümüne yükseltildi; `#storeModal`, `#licenseModal` ve `#projInstallModal` `< 768px` ekranlarda tek sütun ve sıfır taşma ile çalışır.
- **Doğrulama:** Statik kontroller (`index.html` sözdizimi, `sw.js`, `bridge/server.js`, 273 tekil DOM ID, 278 `$('#id')` referansı, `locals(` = 0, 13 izinli `pylab-*` `localStorage` anahtarı, 17/17 `.py` dosyası `analyzePython` 0 sorun + Python 3 `compile()` geçti) ve canlı tarayıcı testleri (Free `ana.py` çalıştırma, Demo Pro anahtarı etkinleştirme, Pro Skulpt `simulasyon.py` + SVG grafik, Pro Pyodide `regresyon.py` + SciPy/Seaborn PNG grafik, `390×844` mobil Mağaza tek sütun + sıfır taşma, **0 JS konsol hatası**) geçti.

## 2026-12-19 (Faz 8 — Hibrit Veri Bilimi Motoru (Pyodide WebAssembly) & Tam Mobil Uyum)
- **Hibrit Python Motoru (`⚡ Otomatik` / `🐍 Skulpt (Hızlı)` / `🧪 Pyodide (Veri Bilimi)`):** Skulpt 1.2.0 anında açılan varsayılan motor olarak korundu; `numpy`, `pandas`, `scipy`, `matplotlib`, `seaborn` veya `numba` içe aktarımı algılandığında **Pyodide v0.27.5 (CPython 3.12 WebAssembly)** tembel (lazy) olarak yüklenir. Çevrimdışı durumda kullanıcıya dostça Türkçe uyarı ve yerleşik Skulpt modül önerisi gösterilir.
- **Veri Bilimi Akış & Grafik Entegrasyonu:** Yerel `pyodide.setStdout` / `setStderr` UTF-8 akışı, `builtins.input`, `/home/pyodide/` çoklu dosya senkronizasyonu, `seaborn` için `micropip` kurulumu, `matplotlib`/`seaborn` `Agg` → yüksek DPI PNG çıktılarının **`📊 GRAFİK`** paneline aktarımı ve çift modlu **`📥 SVG / PNG İndir`** eklendi.
- **Dürüst `numba` Uyumluluk Katmanı:** Tarayıcı içi saf Python `@jit`, `@njit`, `@vectorize`, `@guvectorize`, `prange` ve `typed.List` eklendi; çalıştırmada konsolda bilgilendirici Türkçe uyumluluk bandı gösterilir.
- **`📚 Kütüphaneler` & IntelliSense:** **`🧪 Veri Bilimi & Bilimsel (Pyodide)`** kategorisinde 6 yeni kart (`numpy`, `pandas`, `scipy`, `matplotlib`, `seaborn`, `numba`), deyimsel `+ import`, Türkçe örnekler ve `np.`/`pd.`/`plt.`/`sns.`/`scipy.`/`numba.` nokta tamamlamaları eklendi.
- **Tam Mobil & Tablet Duyarlı Arayüz (`< 768px`):** Masaüstü görünümü %100 korunarak `< 768px` ekranlarda alt gezinme çubuğu (`#mobileNav`), Python hızlı tuş şeridi (`#mobileKeys`), soldan açılır çekmece kenar çubuğu (`max-width: 85vw`), hızlı menü (`#mobileMenuSheet`) ve `96vw` uyumlu modallar eklendi.
- **Service Worker (`sw.js` v8):** `pypi.org`, `files.pythonhosted.org` ve `/pyodide/` yolları önbellek dışı bırakıldı.
- **Doğrulama:** Statik kontroller (`index.html`, `sw.js`, `bridge/server.js`, 249 DOM ID, `locals(` = 0, 11 `pylab-*` `localStorage` anahtarı), birim testleri (`detectPyodidePackages` 7/7, `resolveModuleAlias` 6/6) ve canlı tarayıcı testleri (Skulpt `merhaba.py`/`kripto.py`, Pyodide 6/6: `numpy`, `pandas`, `scipy`, `matplotlib` PNG, `seaborn` PNG, `numba` + Türkçe bilgi bandı, `390×844` mobil sıfır taşma + çekmece + `Tab`/`:` tuşları, **0 JS konsol hatası**) geçti.

## 2026-12-19 (Faz 7 — Çevrimdışı PWA, Sıfır Bağımlılıklı ZIP ve Yan Yana Diff Görüntüleyici)
- **Çevrimdışı PWA (`manifest.json`, `sw.js`, `icons/`):** GitHub Pages alt yol (`./`) uyumlu manifest, `icons/icon.svg`, `icons/icon-192.png` (192×192) ve `icons/icon-512.png` (512×512) ikonları eklendi. `sw.js` (`pylab-editor-v7`) çekirdek dosyaları ve Skulpt 1.2.0 CDN betiklerini önbelleğe alır; `index.html` için ağ-öncelikli, statik/CDN varlıklar için önbellek-öncelikli strateji uygular; `api.github.com`, bulut linkleri, `/api/` ve `:8787` köprü isteklerini asla önbelleğe almaz. `file://` üzerinde hatasız atlanır.
- **Uygulama İçi PWA UX:** `beforeinstallprompt` için **`📲 Uygulamayı Kur`** düğmesi, durum çubuğunda **`🌐 Çevrimiçi` / `⚡ Çevrimdışı Hazır` / `📡 Çevrimdışı Mod`** göstergesi (`#stNet`) ve arka plan güncelleme bandı (`#swUpdateBanner`) eklendi.
- **Sıfır Bağımlılıklı Saf JS ZIP Motoru (`buildZipBlob` / `parseZipArrayBuffer`):** Harici JSZip CDN bağımlılığı tamamen kaldırıldı. UTF-8 dosya adı desteği (Bit 11), CRC32 doğrulaması, Store (`0`) ve Deflate (`8` — `DecompressionStream('deflate-raw')`) açma, `../` path traversal temizliği, 2 MB ve ikili dosya filtresi eklendi. Explorer ve Komut Paleti’nde **`📦 ZIP İndir`** (`pylab-proje-YYYYMMDD.zip`) ve **`📥 ZIP Yükle`** (Birleştir / Değiştir modalı) çalışır.
- **⚖️ Yan Yana Kod Karşılaştırıcı (`#diffModal`):** Saf JS LCS tabanlı satır farkı motoru eklendi. Aktif dosyayı **Uzak / İlk Sürüm (`origCode`)** veya çalışma alanındaki başka bir dosyayla yeşil (`+`) / kırmızı (`-`) vurgularla karşılaştırır; `+X eklendi · -Y silindi` rozeti ve **`Sadece Değişiklikler`** / **`Tüm Satırlar`** geçişi içerir.
- **Üst Başlık Çubuğu Cilası:** `titlebar` esnek (`flex`) düzene geçirildi; `1280px` altında ikincil etiketler gizlenerek çakışma tamamen önlendi.
- **Doğrulama:** JS sözdizimi (`index.html`, `sw.js`, `bridge/server.js`), `manifest.json` & PNG başlık/boyut doğrulaması, 229 DOM ID bütünlüğü, `locals(` = 0, 11 `pylab-*` `localStorage` anahtarı, JSZip CDN kaldırıldı kontrolü, Store+Deflate ZIP Türkçe/traversal/ikili birim testleri, LCS Diff birim testleri ve canlı tarayıcı testleri (`⚡ Çevrimdışı Hazır`, `manifest.json` 200 OK, `pylab-proje-20261219.zip` indirme, `#zipInBtn`, `#diffModal` `+2 eklendi · -1 silindi` + `Sadece Değişiklikler` + kaynak geçişi, Komut Paleti, 0 JS konsol hatası) geçti.

## 2026-12-19 (Faz 6 — Akıllı Kodlama Paketi)
- 🩺 Türkçe Hata Tercümanı (`Ne oldu? / Nasıl düzeltirsin?`), Akıllı Modül IntelliSense (`modul.`), `grafik.py` + `📊 GRAFİK` SVG sekmesi, `siber`/`fizik`/`donusum`/`metin_analiz` modülleri ve 🔀 SVG Akış Şeması Üretici (`#flowchartModal`) eklendi.

## 2026-12-19 (Faz 5 — `📚 Kütüphaneler` Gezgini & Yerleşik Lab Modülleri)
- Canlı aramalı 5 kategorili kütüphane gezgini, `istatistik`/`matris`/`kripto`/`veriyapilari` + saf Python `json` uyumluluk katmanı, çalışma alanı `.py` canlı `import` desteği ve `#libSrcModal` eklendi.

## 2026-12-19 (Faz 4 — Güvenli Uzak Erişim & Proje Yönetimi: `☁️ Uzak Erişim`)
- Sıfır kalıcı gizli bilgi mimarisi, 🐙 GitHub REST API v3, 🔗 Bulut Linki, 🖥️ SSH/SFTP & FTP istemcisi ve isteğe bağlı güvenlik sertleştirilmiş `bridge/` servisi eklendi.

## 2026-12-19 (Faz 3 — Premium VS Code Cilası, Sınıf Araçları ve Kod Sağlık Puanı)
- Hoş Geldiniz Sekmesi, Yazı Tipi Seçici, Zen Modu, Minimap, Linkle Paylaş (`#share=...`), Lab Ödev Teslim Raporu (PDF), Kod Sağlık Puanı & `✨ Düzelt`.

## 2026-12-18 (Faz 2 — VS Code Workbench, 12 Tema ve İleri Lab Araçları)
- VS Code workbench düzeni, 12 tema, Komut Paleti, Bul & Değiştir, Tüm Dosyalarda Ara, Anahat, Güvenlik & Analiz.

## 2026-12-18 (Faz 1 — Çekirdek Standalone Lab IDE)
- İlk sürüm (`index.html`): Skulpt 1.2.0 tabanlı tek dosyalık Python lab IDE.
