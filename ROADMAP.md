# ROADMAP.md — PyLab Editör Yol Haritası

## Faz 1 — Çekirdek VS Code tarzı Lab IDE
- [x] Tek dosya `index.html` (Skulpt 1.2.0, `file://` uyumlu), Çalıştır/Durdur/İzle/Açıkla, 6 hazır lab şablonu, `fstrFix`, `locals()` olmayan Değişken İzleyici

## Faz 2 — Gerçekçi VS Code Workbench, 12 Tema ve İleri Düzey Lab Araçları
- [x] 36px Başlık, 48px Etkinlik Çubuğu, 12 VS Code teması, Komut Paleti, Bul & Değiştir, Tüm Dosyalarda Ara, Anahat, Güvenlik Analizi, Sözcük Kaydırma

## Faz 3 — Premium VS Code Cilası, Sınıf Araçları ve Kod Sağlık Puanı
- [x] Hoş Geldiniz Sekmesi (`pylab-welcome`), Yazı Tipi Seçici (`pylab-font`), Zen / Sunum Modu (`Ctrl+K Z`), Kod Haritası (`pylab-minimap`), Linkle Paylaş (`#share=...`), Lab Ödev Teslim Raporu (`pylab-student`), Kod Sağlık Puanı & `✨ Düzelt`

## Faz 4 — Güvenli Uzak Erişim & Proje Yönetimi (`☁️ Uzak Erişim`)
- [x] Sıfır kalıcı gizli bilgi mimarisi, 🐙 GitHub REST API v3 (okuma/yazma), 🔗 Bulut Linki (akıllı çözümleyici + CORS yedeği), 🖥️ SSH/SFTP & FTP istemcisi, isteğe bağlı güvenlik sertleştirilmiş `bridge/` servisi

## Faz 5 — `📚 Kütüphaneler` (Kategorili Kütüphane Gezgini & Yerleşik Lab Modülleri)
- [x] Canlı aramalı 5 kategorili kütüphane gezgini, `istatistik`/`matris`/`kripto`/`veriyapilari` + saf Python `json` uyumluluk katmanı, çalışma alanı `.py` canlı `import` desteği, `#libSrcModal`

## Faz 6 — Akıllı Kodlama Paketi (Smart Coding Suite)
- [x] 🩺 Türkçe Hata Tercümanı (`Ne oldu? / Nasıl düzeltirsin?`), Akıllı Modül IntelliSense (`modul.`), `grafik.py` + `📊 GRAFİK` SVG sekmesi, `siber`/`fizik`/`donusum`/`metin_analiz` modülleri, 🔀 SVG Akış Şeması Üretici

## Faz 7 — Çevrimdışı PWA, Sıfır Bağımlılıklı ZIP ve Yan Yana Diff Görüntüleyici
- [x] **Çevrimdışı PWA (`manifest.json`, `sw.js`, `icons/`):** Göreceli `./` yolları, Skulpt 1.2.0 CDN ön önbellekleme, ağ-öncelikli HTML / önbellek-öncelikli varlık stratejisi, `file://` güvenli kayıt, `📲 Uygulamayı Kur` düğmesi, `#stNet` çevrimdışı durum göstergesi ve yeni sürüm güncelleme bandı (`#swUpdateBanner`)
- [x] **Sıfır Bağımlılıklı Saf JS ZIP Motoru:** Harici JSZip CDN kaldırıldı; UTF-8 Bit 11 + CRC32 + Store/Deflate (`DecompressionStream`) destekli **`📦 ZIP İndir`** (`pylab-proje-YYYYMMDD.zip`) ve path traversal korumalı **`📥 ZIP Yükle`** (Birleştir / Değiştir modalı)
- [x] **⚖️ Yan Yana Kod Karşılaştırıcı (LCS Diff Viewer):** `Uzak / İlk Sürüm` veya çalışma alanındaki başka bir dosyayla yeşil/kırmızı yan yana fark görünümü, `+X eklendi · -Y silindi` rozeti ve `Sadece Değişiklikler` geçişi
- [x] **Duyarlı Başlık Çubuğu Cilası:** Geniş/dar dizüstü ekranlarında `Komut Paleti...` çubuğunun sağ düğmelerle çakışmaması için `flex` yerleşim iyileştirmesi
- [x] Statik, birim (Store + Deflate ZIP, LCS Diff, PNG başlıkları) ve canlı tarayıcı testleri (0 JS konsol hatası)

## Faz 8 — Hibrit Veri Bilimi Motoru (Pyodide WebAssembly) & Tam Mobil Uyum
- [x] **Hibrit Motor Yönlendirici (`⚡ Otomatik` / `🐍 Skulpt` / `🧪 Pyodide`):** Skulpt 1.2.0 anında varsayılan kalır; `numpy`, `pandas`, `scipy`, `matplotlib`, `seaborn` veya `numba` algılandığında Pyodide v0.27.5 CDN’den tembel (lazy) yüklenir
- [x] **Tam Veri Bilimi Desteği:** `pyodide.loadPackage(...)` + `seaborn` için `micropip`, `/home/pyodide/` çalışma alanı senkronizasyonu, yerel `setStdout`/`setStderr` UTF-8 akışı, `builtins.input` ve Türkçe Hata Tercümanı entegrasyonu
- [x] **Matplotlib & Seaborn → `📊 GRAFİK` PNG Köprüsü:** `Agg` arka ucu ve `plt.show()` yaması ile yüksek DPI PNG çıktıları, otomatik sekme geçişi ve **`📥 SVG / PNG İndir`** desteği
- [x] **`numba` Uyumluluk Katmanı:** Saf Python `@jit`, `@njit`, `@vectorize`, `@guvectorize`, `prange` ve `typed.List` + konsolda dürüst Türkçe bilgi bandı
- [x] **`📚 Kütüphaneler` & IntelliSense:** Yeni **`🧪 Veri Bilimi & Bilimsel (Pyodide)`** kategorisi (6 kart), `Pyodide` / `Uyumluluk` rozetleri, deyimsel `+ import`, çalışır Türkçe örnekler ve `np.`/`pd.`/`plt.`/`sns.`/`scipy.`/`numba.` tamamlama
- [x] **Tam Mobil & Tablet Duyarlı Arayüz (`< 768px`):** Sabit alt gezinme çubuğu (`#mobileNav`), Python hızlı tuş şeridi (`#mobileKeys`), soldan açılır çekmece kenar çubuğu (`#sbBackdrop`, `✕`), hızlı menü (`#mobileMenuSheet`), `96vw` modallar ve sıfır yatay taşma
- [x] **`sw.js` v8:** `pypi.org`, `files.pythonhosted.org` ve `/pyodide/` önbellek dışı bırakıldı
- [x] Statik, birim ve canlı tarayıcı testleri (Skulpt regresyon + 6/6 Pyodide veri bilimi paketi + `390×844` mobil, 0 JS konsol hatası)

## Faz 9 — WordPress Tarzı Proje & Eklenti Mağazası (`🏪 Mağaza`) ve Pro Lisanslama Mimarisi
- [x] **Mağaza Arayüzü (`#storeModal`):** Etkinlik çubuğu `🏪`, mobil `#mobileMenuSheet`, Hoş Geldiniz ekranı ve Komut Paleti (`Ctrl+Shift+P`) bağlantıları; canlı arama ve 7 filtre hapı (`Tümü`, `🆓 Ücretsiz`, `⭐ Pro`, `📊 Veri Bilimi`, `🛡️ Siber Güvenlik`, `🎓 Otomasyon & Ders`, `🔌 Eklentiler`)
- [x] **6 Çok Dosyalı Hazır Türkçe Proje (17 `.py` dosyası, tamamı `analyzePython` 100/100 A+):**
  - Ücretsiz: `🎓 Öğrenci Not & Karne Otomasyonu` (Skulpt), `🛡️ Siber Güvenlik Araç Seti` (Skulpt), `📊 Satış & Veri Analizi Paneli` (Pyodide)
  - Pro: `📈 Bilimsel İstatistik & Regresyon Laboratuvarı` (Pyodide + SciPy + Seaborn), `🧮 Gelişmiş Matris & Fizik Simülatörü` (Skulpt + SVG Grafik), `⚡ Yüksek Performanslı Monte Carlo & Numba Paketi` (Pyodide + Numba)
- [x] **Çok Dosyalı Pyodide Algılaması (`detectWorkspacePyodidePackages`):** Yardımcı çalışma alanı `.py` dosyalarındaki `numpy`/`pandas`/`scipy`/`matplotlib`/`seaborn`/`numba` içe aktarımlarını özyinelemeli tespit eder
- [x] **2 Çalışma Alanı Eklentisi (`pylab-plugins`):** `📝 Otomatik Docstring & Yorum Eklentisi` (Ücretsiz) ve `🎨 Özel PDF Kurumsal Kapak Eklentisi` (Pro)
- [x] **Önizleme & 1-Tık Kurulum (`#projInstallModal`):** Mağaza içi dosya sekmeli kod önizleme, `➕ Mevcut dosyalara ekle` / `🚀 Yeni çalışma alanı olarak aç`
- [x] **Pro Lisanslama & Ödeme Kancası (`#licenseModal`):** Yapılandırılabilir `PYLAB_CHECKOUT_URL` sabiti (Shopier / Iyzico / LemonSqueezy / Gumroad), deterministik sağlama doğrulaması, **`🧪 Demo Pro Anahtarı Dene`** (`PYLAB-PRO-2026-CMYO`), `localStorage`’da yalnızca `pylab-license` durum bayrağı (ham anahtar saklanmaz) ve `Ücretsiz Plana Dön`
- [x] **`.pylab-paket.json` Dışa / İçe Aktarma:** Çalışma alanını özel şablon paketi olarak indirip geri yükleme
- [x] **`sw.js` v9** & tam mobil uyum (`390×844` tek sütun kartlar, sıfır yatay taşma, 0 JS konsol hatası)

## Faz 9.1 — Projeksiyon / Tam Ekran Çözünürlük Uyumu & Ayrı Mobil Kurallar
- [x] **Projeksiyon & Sınıf Ekranı Uyumu (`1920×1080` DPI, `1366×768`, `1280×720`, `1024×768`, F11 / `:fullscreen`):** `100dvh` + `overflow-x: clip`, kademeli başlık/durum çubuğu daraltma, yapışkan `.pacts`, sınırlı split pane ve `100dvh` kaydırılabilir modallar
- [x] **Ayrı Mobil Kurallar (`<= 768px` & `390×844`):** Dokunmatik hedefler, `#chartOut`/`#stageK` sıfır taşma ve `visualViewport` sanal klavye (`mob-kb-open`) koruması
- [x] **`sw.js` v10** önbellek güncellemesi ve statik bütünlük doğrulaması

## Faz 10 — Gelecek Fikirler (başlanmadı)
- [ ] Gerçek ödeme sağlayıcısı (`PYLAB_CHECKOUT_URL`) ve öğretmen ödev/otomatik test paketi entegrasyonu
- [ ] Gerçek laboratuvar bilgisayarlarında (Edge/Chrome) ve telefonlarda saha testi
