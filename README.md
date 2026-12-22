# PyLab Editör

Çınarcık MYO · Yalova Üniversitesi bilgisayar laboratuvarları için **kurulumsuz, çevrimdışı çalışabilen VS Code tarzı Python Lab IDE (PWA)**.

## Kullanım
1. `index.html` dosyasını Chrome veya Edge ile açın (çift tıklamak yeterlidir) ya da GitHub Pages üzerinden yayınlayın.
2. İlk çevrimiçi ziyaretten sonra uygulama **⚡ Çevrimdışı Hazır** durumuna geçer ve **`📲 Uygulamayı Kur`** düğmesiyle masaüstü/tablet uygulaması olarak kurulabilir.
3. **👋 Hoş Geldiniz** ekranından yeni bir dosya veya hazır şablon açın; sağ üstte **✅ Python hazır** göstergesi belirdiğinde **▶ Çalıştır (`Ctrl+Enter`)** ile çalıştırın.

> İlk çevrimiçi açılışta Skulpt 1.2.0 (`skulpt.min.js`, `skulpt-stdlib.js`) Service Worker tarafından önbelleğe alınır; sonraki ziyaretlerde internet olmadan Python çalıştırılabilir. `file://` üzerinde PWA kaydı sessizce atlanır.

## Öne Çıkan Özellikler
- **Gerçekçi VS Code Workbench & 12 Tema:** 36px başlık çubuğu, 48px sol etkinlik çubuğu (`📁 🔎 🧩 📚 🛡️ ☁️ 🏪 👋 ⚙️`), **👋 Hoş Geldiniz**, canlı **Breadcrumbs**, sürüklenebilir **Alt / Sağ Panel**, 12 VS Code teması, 4 yazı tipi, **Zen / Sunum Modu (`Ctrl+K Z`)** ve **Kod Haritası (Minimap)**.
- **🏪 Proje & Eklenti Mağazası & Pro Lisanslama:** WordPress tarzı aranabilir ve filtrelenebilir mağaza; 6 çok dosyalı hazır Türkçe proje (3 Ücretsiz + 3 Pro, Skulpt & Pyodide), 2 çalışma alanı eklentisi (`📝 Otomatik Docstring`, `🎨 Özel PDF Kurumsal Kapak`), mağaza içi kod önizleme, tek tıkla kurulum, `.pylab-paket.json` şablon paketi dışa/içe aktarma, yapılandırılabilir `PYLAB_CHECKOUT_URL` ödeme kancası ve **`🧪 Demo Pro Anahtarı Dene`** (`PYLAB-PRO-2026-CMYO`).
- **Çevrimdışı PWA & Sıfır Bağımlılıklı ZIP:**
  - `manifest.json`, `sw.js` ve maskable ikonlarla tam çevrimdışı kullanım desteği.
  - **Harici kütüphane olmadan** saf JS ZIP motoru: Explorer’dan **`📦 ZIP İndir`** (`pylab-proje-YYYYMMDD.zip`) ve **`📥 ZIP Yükle`** (Birleştir / Değiştir, path traversal korumalı, UTF-8 ve Deflate destekli).
- **Akıllı Kodlama Paketi:**
  - **🩺 Türkçe Hata Tercümanı:** **Ne oldu? / Nasıl düzeltirsin?** ve `↗ Satır N’e git` tanı kartı.
  - **Akıllı Modül IntelliSense (`modul.`):** Standart modüller, 10 yerleşik PyLab modülü, takma adlar ve yerel çalışma alanı `.py` dosyaları için nokta tetiklemeli tamamlama.
  - **⚖️ Yan Yana Kod Karşılaştırıcı (Diff):** LCS tabanlı diff görünümü (`Uzak / İlk Sürüm` veya başka bir dosya ile `+X eklendi · -Y silindi`, `Sadece Değişiklikler`).
  - **🔀 Görsel Akış Şeması (SVG):** Zoom ve `📥 SVG İndir` destekli otomatik akış şeması.
  - **📊 `grafik.py` (SVG) & `matplotlib`/`seaborn` (PNG) Çıktısı:** Python’dan grafik üretip SVG veya PNG olarak indirme.
- **Hibrit Python Motoru (Skulpt 1.2.0 + Pyodide v0.27.5 WebAssembly):**
  - `⚡ Otomatik` (varsayılan), `🐍 Skulpt (Hızlı)` ve `🧪 Pyodide (Veri Bilimi)` motor seçici.
  - `numpy`, `pandas`, `scipy`, `matplotlib`, `seaborn` (`micropip`) ve saf Python `numba` uyumluluk katmanı (`@njit`, `prange`, `typed.List`).
  - `matplotlib` / `seaborn` grafikleri otomatik yüksek DPI PNG olarak **`📊 GRAFİK`** paneline aktarılır (**`📥 PNG / SVG İndir`**).
- **Projeksiyon, Tam Ekran & Ayrı Mobil Uyum:** `1024×768` (4:3), `1280×720`, `1366×768`, `1920×1080` (%125–%150 DPI) ve F11 tam ekranda sıfır taşma ile çalışan kademeli üst/durum çubuğu ve kaydırılabilir modallar; `<= 768px` (`390×844` dahil) mobil cihazlarda ise ayrı alt gezinme çubuğu (`Kod / Çıktı / Dosyalar / Kütüphane / Menü`), Python hızlı tuş şeridi (`Tab : ( ) [ ] { } " ' = # _ ▶`), soldan açılır çekmece ve sanal klavye uyumu.
- **📚 Kütüphaneler Gezgini & 10 Yerleşik Lab Modülü + 6 Veri Bilimi Kartı:** `math`, `random`, `time`, `datetime`, `turtle`, `json` (saf Python), `re`, `string` + yerleşik `istatistik`, `matris`, `kripto`, `veriyapilari`, `grafik`, `siber`, `fizik`, `donusum`, `metin_analiz` + Pyodide `numpy`, `pandas`, `scipy`, `matplotlib`, `seaborn`, `numba` + çalışma alanı çoklu dosya `import`.
- **☁️ Güvenli Uzak Erişim:** 🐙 GitHub REST API v3 (okuma/yazma, `Ctrl+Alt+S`), 🔗 Bulut Linki (akıllı çözümleyici + CORS yedeği) ve isteğe bağlı `bridge/` servisiyle 🖥️ SSH/SFTP & FTP. Uzak kimlik bilgileri asla `localStorage`’a kaydedilmez.
- **Sınıf & Laboratuvar Araçları:** 🔗 Linkle Paylaş (`#share=...`), 📄 Lab Ödev Teslim Raporu (PDF), 🛡️ Kod Sağlık Puanı (`0–100` + `A+`–`D`) & `✨ Düzelt`, interaktif Konsol, `locals()` olmayan Değişken İzleyici, Turtle Sahnesi, Satır Satır Açıklama.

## Proje Dosyaları
`index.html` (ana uygulama) · `manifest.json` · `sw.js` · `icons/` · `bridge/` (isteğe bağlı SSH/FTP & CORS köprü servisi) · `AGENT_RULES.md` · `ARCHITECTURE.md` · `ROADMAP.md` · `CHANGELOG.md`.
