# PyLab Editör

Çınarcık MYO · Yalova Üniversitesi bilgisayar laboratuvarları için **kurulumsuz, çevrimdışı çalışabilen VS Code tarzı Python Lab IDE (PWA)**.

## Kullanım
1. `index.html` dosyasını Chrome veya Edge ile açın (çift tıklamak yeterlidir) ya da GitHub Pages üzerinden yayınlayın.
2. İlk çevrimiçi ziyaretten sonra uygulama **⚡ Çevrimdışı Hazır** durumuna geçer ve **`📲 Uygulamayı Kur`** düğmesiyle masaüstü/tablet uygulaması olarak kurulabilir.
3. **👋 Hoş Geldiniz** ekranından yeni bir dosya veya hazır şablon açın; sağ üstte **✅ Python hazır** göstergesi belirdiğinde **▶ Çalıştır (`Ctrl+Enter`)** ile çalıştırın.

> İlk çevrimiçi açılışta Skulpt 1.2.0 (`skulpt.min.js`, `skulpt-stdlib.js`) Service Worker tarafından önbelleğe alınır; sonraki ziyaretlerde internet olmadan Python çalıştırılabilir. `file://` üzerinde PWA kaydı sessizce atlanır.

## Öne Çıkan Özellikler
- **Gerçekçi VS Code Workbench & 12 Tema:** 36px başlık çubuğu, 48px sol etkinlik çubuğu (`📁 🔎 🧩 📚 🛡️ ☁️ 👋 ⚙️`), **👋 Hoş Geldiniz**, canlı **Breadcrumbs**, sürüklenebilir **Alt / Sağ Panel**, 12 VS Code teması, 4 yazı tipi, **Zen / Sunum Modu (`Ctrl+K Z`)** ve **Kod Haritası (Minimap)**.
- **Çevrimdışı PWA & Sıfır Bağımlılıklı ZIP:**
  - `manifest.json`, `sw.js` ve maskable ikonlarla tam çevrimdışı kullanım desteği.
  - **Harici kütüphane olmadan** saf JS ZIP motoru: Explorer’dan **`📦 ZIP İndir`** (`pylab-proje-YYYYMMDD.zip`) ve **`📥 ZIP Yükle`** (Birleştir / Değiştir, path traversal korumalı, UTF-8 ve Deflate destekli).
- **Akıllı Kodlama Paketi:**
  - **🩺 Türkçe Hata Tercümanı:** **Ne oldu? / Nasıl düzeltirsin?** ve `↗ Satır N’e git` tanı kartı.
  - **Akıllı Modül IntelliSense (`modul.`):** Standart modüller, 10 yerleşik PyLab modülü, takma adlar ve yerel çalışma alanı `.py` dosyaları için nokta tetiklemeli tamamlama.
  - **⚖️ Yan Yana Kod Karşılaştırıcı (Diff):** LCS tabanlı diff görünümü (`Uzak / İlk Sürüm` veya başka bir dosya ile `+X eklendi · -Y silindi`, `Sadece Değişiklikler`).
  - **🔀 Görsel Akış Şeması (SVG):** Zoom ve `📥 SVG İndir` destekli otomatik akış şeması.
  - **📊 `grafik.py` (SVG Grafik Çıktısı):** Python’dan sütun, çizgi ve pasta grafiği üretip indirme.
- **📚 Kütüphaneler Gezgini & 10 Yerleşik Lab Modülü:** `math`, `random`, `time`, `datetime`, `turtle`, `json` (saf Python), `re`, `string` + yerleşik `istatistik`, `matris`, `kripto`, `veriyapilari`, `grafik`, `siber`, `fizik`, `donusum`, `metin_analiz` + çalışma alanı çoklu dosya `import`.
- **☁️ Güvenli Uzak Erişim:** 🐙 GitHub REST API v3 (okuma/yazma, `Ctrl+Alt+S`), 🔗 Bulut Linki (akıllı çözümleyici + CORS yedeği) ve isteğe bağlı `bridge/` servisiyle 🖥️ SSH/SFTP & FTP. Uzak kimlik bilgileri asla `localStorage`’a kaydedilmez.
- **Sınıf & Laboratuvar Araçları:** 🔗 Linkle Paylaş (`#share=...`), 📄 Lab Ödev Teslim Raporu (PDF), 🛡️ Kod Sağlık Puanı (`0–100` + `A+`–`D`) & `✨ Düzelt`, interaktif Konsol, `locals()` olmayan Değişken İzleyici, Turtle Sahnesi, Satır Satır Açıklama.

## Proje Dosyaları
`index.html` (ana uygulama) · `manifest.json` · `sw.js` · `icons/` · `bridge/` (isteğe bağlı SSH/FTP & CORS köprü servisi) · `AGENT_RULES.md` · `ARCHITECTURE.md` · `ROADMAP.md` · `CHANGELOG.md`.
