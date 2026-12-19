# PyLab Editör

Çınarcık MYO · Yalova Üniversitesi bilgisayar laboratuvarları için **kurulumsuz, tarayıcıda çalışan VS Code tarzı Python Lab IDE**.

## Kullanım
1. `index.html` dosyasını Chrome veya Edge ile açın (çift tıklamak yeterlidir) ya da GitHub Pages üzerinden yayınlayın.
2. **👋 Hoş Geldiniz** ekranından yeni bir dosya veya hazır şablon açın; sağ üstte **✅ Python hazır** göstergesi belirdiğinde **▶ Çalıştır (`Ctrl+Enter`)** ile çalıştırın.

> İlk açılışta Skulpt 1.2.0 ve JSZip CDN üzerinden yüklenir; bunun için internet bağlantısı gerekir.

## Öne Çıkan Özellikler
- **Gerçekçi VS Code Workbench:** 36px başlık çubuğu, 48px sol etkinlik çubuğu (`📁 🔎 🧩 📚 🛡️ ☁️ 👋 ⚙️`), **👋 Hoş Geldiniz** sekmesi, değişiklik noktalı (`●`) sekmeler, canlı **Breadcrumbs** konum izi, sürüklenebilir **Alt Panel / Sağ Panel** ve 24px renkli durum çubuğu.
- **12 Kürasyonlu VS Code Teması & 4 Yazı Tipi:** Dark+, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Catppuccin Mocha, Nord, Gruvbox Dark, Solarized Dark, GitHub Dark, VS Code Light+, GitHub Açık · `Cascadia Code`, `JetBrains Mono`, `Fira Code`, `Consolas (Sistem)`.
- **Sunum & Üretkenlik Araçları:** **Zen / Sunum Modu (`Ctrl+K Z`)**, tema uyumlu **Kod Haritası (Minimap)**, **Sözcük Kaydırma (`Alt+Z`)**, Satır Çoğaltma (`Shift+Alt+↓`), Satır Taşıma (`Alt+↑/↓`), **Komut Paleti (`Ctrl+Shift+P` / `F1`)**, **Bul & Değiştir (`Ctrl+F` / `Ctrl+H`)**, **Tüm Dosyalarda Ara (`Ctrl+Shift+F`)** ve **Anahat (Outline)**.
- **📚 Kütüphaneler Gezgini & Yerleşik Lab Modülleri:**
  - Canlı aramalı 5 kategori: **Hesaplamalar** (`math`, `random`, `time`, `datetime`), **Grafik & Görselleştirme** (`turtle`), **Metin, Veri & Yapılar** (`json` saf Python uyumluluk katmanıyla, `re`, `string`), **Gelişmiş Lab Modülleri** (`istatistik`, `matris`, `kripto`, `veriyapilari`) ve **Çalışma Alanı Modülleri**.
  - Her kartta **`+ import`**, **`⚡ Örnek Aç`**, gelişmiş modüllerde **`👁️ Kaynağı Gör`** ve imlece kod ekleyen tıklanabilir fonksiyon listesi bulunur.
  - Çalışma alanındaki `.py` dosyaları başka bir dosyadan doğrudan `import modul_adi` ile içe aktarılabilir.
- **☁️ Güvenli Uzak Erişim & Proje Yönetimi:**
  - **🐙 GitHub (Doğrudan Tarayıcıdan):** GitHub REST API v3 ile repo listeleme, dosya açma (`🐙` sekme rozeti), `➕ Yeni Dosya`, `🔄 Yenile (Pull)` ve `⬆️ Commit & Push` (`Ctrl+Alt+S`, UTF-8 Base64, `409 Conflict` uyarısı). Fine-Grained PAT rehberi dahildir.
  - **🔗 Bulut Linki:** GitHub `blob`→`raw`, GitHub Gist, Google Drive ve OneDrive paylaşım linkleri için akıllı çözümleyici ve CORS engellerinde yardımcı Türkçe yönlendirme.
  - **🖥️ SSH / SFTP & FTP (İsteğe Bağlı `bridge/` Servisi):** Yerel veya HTTPS ters vekil arkasında çalışan isteğe bağlı Node.js köprü servisi ile uzak dizin gezgini, dosya açma ve `Ctrl+Alt+S` ile sunucuya kaydetme. Kurulum için `bridge/README.md` dosyasına bakın.
  - **Güvenlik:** GitHub PAT, SSH parolası, SSH özel anahtarı ve FTP parolası asla `localStorage`’a kaydedilmez; sekme kapanınca veya bağlantıyı kesince silinir.
- **Sınıf & Laboratuvar Araçları:**
  - **🔗 Linkle Paylaş (`#share=...`):** Aktif dosyayı UTF-8 Türkçe karakter destekli bağlantıyla tek tıkla paylaşın.
  - **📄 Lab Ödev Teslim Raporu:** Öğrenci adı/numarası, numaralı Python kodu, son konsol çıktısı ve Kod Sağlık Puanı özetini içeren yazdırılabilir PDF raporu oluşturun.
- **🛡️ Kod Sağlık Puanı (0–100 + `A+`–`D`) & Tek Tıkla `✨ Düzelt`:** `eval()`/`exec()`, sabit parola/API anahtarı, `break`’siz `while True`, çıplak `except:`, yerleşik isim gölgeleme ve kullanılmayan değişkenleri tespit eder; uygun bulguları tek tıkla güvenli hale getirir.
- **Çalıştırma & Öğrenme:** İnteraktif `input()` destekli **Konsol**, Skulpt 1.2.0 uyumlu adım adım **Değişken İzleyici** (`⏮ ◀ ▶ ⏭`), **Turtle Sahnesi**, **Satır Satır Türkçe Açıklama**, **6 Hazır Lab Şablonu** ve **8 Hızlı Parçacık**.
- **Dosya & Yedekleme:** `.py` aç/indir, tüm çalışma alanını **Proje (.zip)** olarak indir ve **JSON Yedekle / Geri Yükle**.

## Kısayollar
Üst çubuktaki **`?`** düğmesine basarak veya **`Ctrl+K`** kısayoluyla tüm Türkçe kısayolları görüntüleyebilirsiniz (`Ctrl+Alt+S` ile aktif uzak dosyayı kaydet/push).

## Kısıtlar ve Veri Saklama
- Tarayıcı Python motoru (Skulpt 1.2.0) standart Python’u (turtle, math, random dahil) ve PyLab yerleşik lab modüllerini (`istatistik`, `matris`, `kripto`, `veriyapilari`, saf Python `json`) çalıştırır; NumPy, Pandas, Flask gibi harici paketlerde konsol kurulum komutunu (`pip install ...`) gösterir. `match-case` (Python 3.10) ve `re.sub` desteklenmez.
- Dosyalar, öğrenci raporu bilgileri ve ayarlar yalnızca bu tarayıcının `localStorage` alanında (`pylab-*`) saklanır. Uzak kimlik bilgileri ise kalıcı olarak saklanmaz. Ortak laboratuvar bilgisayarlarından çıkmadan önce **⚙️ → Yedek (JSON)** veya **`.py` İndir** ile yedeğinizi alın ve uzak bağlantıları **🔌 Bağlantıyı Kes & Temizle** ile kapatın.

## Proje Dosyaları
`index.html` (bağımsız ana uygulama) · `bridge/` (isteğe bağlı SSH/FTP & CORS köprü servisi: `server.js`, `package.json`, `README.md`) · `AGENT_RULES.md` · `ARCHITECTURE.md` · `ROADMAP.md` · `CHANGELOG.md`.
