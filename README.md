# PyLab Editör

Çınarcık MYO · Yalova Üniversitesi bilgisayar laboratuvarları için **kurulumsuz, tarayıcıda çalışan VS Code tarzı Python Lab IDE**.

## Kullanım
1. `index.html` dosyasını Chrome veya Edge ile açın (çift tıklamak yeterlidir) ya da GitHub Pages üzerinden yayınlayın.
2. **👋 Hoş Geldiniz** ekranından yeni bir dosya veya hazır şablon açın; sağ üstte **✅ Python hazır** göstergesi belirdiğinde **▶ Çalıştır (`Ctrl+Enter`)** ile çalıştırın.

> İlk açılışta Skulpt 1.2.0 ve JSZip CDN üzerinden yüklenir; bunun için internet bağlantısı gerekir.

## Öne Çıkan Özellikler
- **Gerçekçi VS Code Workbench:** 36px başlık çubuğu, 48px sol etkinlik çubuğu (`📁 🔎 🧩 🛡️ 👋 ⚙️`), **👋 Hoş Geldiniz** sekmesi, değişiklik noktalı (`●`) sekmeler, canlı **Breadcrumbs** konum izi, sürüklenebilir **Alt Panel / Sağ Panel** ve 24px renkli durum çubuğu.
- **12 Kürasyonlu VS Code Teması & 4 Yazı Tipi:** Dark+, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Catppuccin Mocha, Nord, Gruvbox Dark, Solarized Dark, GitHub Dark, VS Code Light+, GitHub Açık · `Cascadia Code`, `JetBrains Mono`, `Fira Code`, `Consolas (Sistem)`.
- **Sunum & Üretkenlik Araçları:** **Zen / Sunum Modu (`Ctrl+K Z`)**, tema uyumlu **Kod Haritası (Minimap)**, **Sözcük Kaydırma (`Alt+Z`)**, Satır Çoğaltma (`Shift+Alt+↓`), Satır Taşıma (`Alt+↑/↓`), **Komut Paleti (`Ctrl+Shift+P` / `F1`)**, **Bul & Değiştir (`Ctrl+F` / `Ctrl+H`)**, **Tüm Dosyalarda Ara (`Ctrl+Shift+F`)** ve **Anahat (Outline)**.
- **Sınıf & Laboratuvar Araçları:**
  - **🔗 Linkle Paylaş (`#share=...`):** Aktif dosyayı UTF-8 Türkçe karakter destekli bağlantıyla tek tıkla paylaşın.
  - **📄 Lab Ödev Teslim Raporu:** Öğrenci adı/numarası, numaralı Python kodu, son konsol çıktısı ve Kod Sağlık Puanı özetini içeren yazdırılabilir PDF raporu oluşturun.
- **🛡️ Kod Sağlık Puanı (0–100 + `A+`–`D`) & Tek Tıkla `✨ Düzelt`:** `eval()`/`exec()`, sabit parola/API anahtarı, `break`’siz `while True`, çıplak `except:`, yerleşik isim gölgeleme ve kullanılmayan değişkenleri tespit eder; uygun bulguları tek tıkla güvenli hale getirir.
- **Çalıştırma & Öğrenme:** İnteraktif `input()` destekli **Konsol**, Skulpt 1.2.0 uyumlu adım adım **Değişken İzleyici** (`⏮ ◀ ▶ ⏭`), **Turtle Sahnesi**, **Satır Satır Türkçe Açıklama**, **6 Hazır Lab Şablonu** ve **8 Hızlı Parçacık**.
- **Dosya & Yedekleme:** `.py` aç/indir, tüm çalışma alanını **Proje (.zip)** olarak indir ve **JSON Yedekle / Geri Yükle**.

## Kısayollar
Üst çubuktaki **`?`** düğmesine basarak veya **`Ctrl+K`** kısayoluyla tüm Türkçe kısayolları görüntüleyebilirsiniz.

## Kısıtlar ve Veri Saklama
- Tarayıcı Python motoru (Skulpt 1.2.0) standart Python’u (turtle, math, random dahil) çalıştırır; NumPy, Pandas, Flask gibi harici paketlerde konsol kurulum komutunu (`pip install ...`) gösterir. `match-case` (Python 3.10) desteklenmez.
- Dosyalar, öğrenci raporu bilgileri ve ayarlar yalnızca bu tarayıcının `localStorage` alanında (`pylab-*`) saklanır. Ortak laboratuvar bilgisayarlarından çıkmadan önce **⚙️ → Yedek (JSON)** veya **`.py` İndir** ile yedeğinizi alın.

## Proje Dosyaları
`index.html` (uygulamanın tamamı) · `AGENT_RULES.md` · `ARCHITECTURE.md` · `ROADMAP.md` · `CHANGELOG.md`. `pyblok/` klasörü yalnızca referanstır.
