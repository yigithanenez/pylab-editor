# ROADMAP.md — PyLab Editör Yol Haritası

## Faz 1 — Çekirdek VS Code tarzı Lab IDE
- [x] Proje kuralları, mimari, yol haritası, değişiklik günlüğü dosyaları
- [x] Tek dosya `index.html` (Skulpt 1.2.0 + JSZip, `file://` uyumlu)
- [x] Çalıştır / Durdur / Değişkenleri İzle / Satır Satır Açıkla / `.py` Aç-İndir / Proje (.zip) / JSON Yedekle-Yükle
- [x] Motor durum göstergesi (`⏳ Python yükleniyor…` → `✅ Python hazır`)
- [x] Çok sekmeli editör, `pylab-files` kalıcılığı, 6 hazır lab şablonu
- [x] `createCodeIDE`, Konsol (`input()`), Değişken İzleyici (Skulpt 1.2.0, `locals()` yok), Turtle Sahnesi, Satır Satır Açıklama

## Faz 2 — Gerçekçi VS Code Workbench, 12 Tema ve İleri Düzey Lab Araçları
- [x] Gerçekçi VS Code arayüzü: 36px Üst Başlık Çubuğu, 48px Sol Etkinlik Çubuğu, Kenar Çubuğu, Breadcrumbs, varsayılan Alt Panel ↔ Sağ Panel, 24px renkli Durum Çubuğu
- [x] **12 kürasyonlu VS Code teması** (tam workbench + sözdizimi renklendirme)
- [x] Komut Paleti (`Ctrl+Shift+P` / `F1`), Bul & Değiştir (`Ctrl+F` / `Ctrl+H`), Tüm Dosyalarda Ara (`Ctrl+Shift+F`), Anahat (Outline), 8 hızlı parçacık
- [x] 🛡️ Python Güvenlik & Kod Analizi, Sözcük Kaydırma (`Alt+Z`), Satır Çoğaltma (`Shift+Alt+↓`), Satır Taşıma (`Alt+↑/↓`), Klavye Kısayolları Modalı (`Ctrl+K` / `?`)

## Faz 3 — Premium VS Code Cilası, Sınıf Araçları ve Kod Sağlık Puanı
- [x] **👋 Hoş Geldiniz Sekmesi** (`pylab-welcome` ile başlangıç tercihi, hızlı işlemler, 6 şablon kartı, son dosyalar ve kısayol özeti)
- [x] **🔤 Yazı Tipi Seçici** (`Cascadia Code`, `JetBrains Mono`, `Fira Code`, `Consolas (Sistem)` — `pylab-font`)
- [x] **⛶ Zen / Sunum Modu** (`Ctrl+K Z` veya üst çubuk düğmesi, `+2px` geçici yazı büyütme ve `Esc` ile çıkış hapı)
- [x] **🗺️ Kod Haritası (Minimap)** (tema uyumlu `<canvas>`, tıklama/sürükleme kaydırma, `pylab-minimap` aç/kapat)
- [x] **🔗 Linkle Paylaş (`#share=...`)** (UTF-8 güvenli Base64URL, Türkçe karakter destekli otomatik yeni sekme açma ve hash temizleme)
- [x] **📄 Lab Ödev Teslim Raporu** (`pylab-student` kalıcılığı, numaralı kaynak kod + son konsol çıktısı + Kod Sağlık Puanı içeren yazdırılabilir PDF raporu)
- [x] **🛡️ Kod Sağlık Puanı (0–100 + `A+`/`A`/`B`/`C`/`D`) & Tek Tıkla `✨ Düzelt` (Quick Fix)** (çıplak `except:`, sabit gizli bilgi, `eval(input(...))`)
- [x] Otomatik doğrulama ve canlı tarayıcı testleri (6/6 PASS, 0 konsol hatası)

## Faz 4 — Güvenli Uzak Erişim & Proje Yönetimi (`☁️ Uzak Erişim`)
- [x] **Güvenlik Mimarisi:** Sıfır kalıcı gizli bilgi (`localStorage`’a token/parola/anahtar yazılmaz), güvenlik uyarı bandı ve şifresiz HTTP köprü uyarısı
- [x] **🐙 GitHub Entegrasyonu:** REST API v3 ile repo listeleme, dosya açma (`🐙` sekme ve durum çubuğu rozeti), Fine-Grained PAT rehberi, `➕ Yeni Dosya`, `🔄 Yenile (Pull)` ve `⬆️ Commit & Push` (UTF-8 Base64, `sha`, 409 çakışma uyarısı)
- [x] **🔗 Bulut Linki:** Akıllı URL çözümleyici (GitHub `blob`→`raw`, Gist, Google Drive, OneDrive) ve anlaşılır Türkçe CORS yönlendirme / köprü desteği
- [x] **🖥️ SSH / SFTP & FTP İstemcisi + İsteğe Bağlı `bridge/` Servisi:** `bridge/server.js`, `bridge/package.json`, `bridge/README.md`, 15 dk oturum zaman aşımı, 2 MB sınır, katı SSRF koruması, güvenlik başlıkları, hız sınırlayıcı ve `📖 Köprü Kurulumu` modalı
- [x] **Entegrasyon:** Komut Paleti uzak komutları, Durum Çubuğu aktif bağlantı göstergesi (`#stRemote`), `Ctrl+Alt+S` uzak kaydet/push kısayolu
- [x] Statik, birim, SSRF ve canlı tarayıcı doğrulaması (0 konsol hatası)

## Faz 5 — Gelecek Fikirler (başlanmadı)
- [ ] Skulpt/JSZip yerel kopyası ile tamamen çevrimdışı laboratuvar paketi
- [ ] Çalışma alanındaki `.py` dosyaları arasında çoklu dosya `import` desteği
- [ ] Öğretmen için laboratuvar ödev/otomatik test paketi içe aktarma
- [ ] Gerçek laboratuvar bilgisayarlarında (Edge/Chrome) saha testi
