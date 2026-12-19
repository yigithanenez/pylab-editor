# CHANGELOG.md

## 2026-12-19 (Faz 5 — `📚 Kütüphaneler` Gezgini, Yerleşik Lab Modülleri & Çalışma Alanı `import`)
- **`📚 Kütüphaneler` Etkinlik Çubuğu Görünümü:** `🧩` ve `🛡️` arasına canlı aramalı (modül adı, fonksiyon ve Türkçe açıklama üzerinden `trFold` destekli), daraltılabilir 5 kategorili gezgin eklendi:
  - **🧮 Hesaplamalar:** `math.py`, `random.py`, `time.py`, `datetime.py` (`Standart`).
  - **🎨 Grafik & Görselleştirme:** `turtle.py` (`Standart`).
  - **🔤 Metin, Veri & Yapılar:** `json.py`, `re.py`, `string.py` (`Standart`).
  - **🚀 Gelişmiş Lab Modülleri (`PYLAB_MODULES`):** Kurulumsuz saf Python 3 yerleşik modülleri `istatistik.py`, `matris.py`, `kripto.py`, `veriyapilari.py` (`Gelişmiş`).
  - **📁 Çalışma Alanı Modülleri:** Çalışma alanındaki `.py` dosyaları otomatik listelenir (`Yerel`) ve sembolleri Anahat üzerinden tıklanabilir parçacık olarak sunulur.
- **Birleşik Skulpt `read` Kancası (`pylabSkulptRead` + `clearCachedUserModules`):** Hem **Çalıştır** hem **Değişken İzleyici** içine bağlandı; çalışma alanı `.py` dosyalarından canlı `import` (f-string destekli `fstrFix`), önbellek temizleme ve yerleşik modüller sıfır kurulumla çalışır.
- **Skulpt 1.2.0 Uyum İyileştirmeleri:** Skulpt 1.2.0’da eksik olan `json` modülü için güvenli, `eval()` içermeyen saf Python `json.py` uyumluluk katmanı eklendi. `re.py` kataloğu ve örneği Skulpt 1.2.0’ın gerçek desteğiyle (`search`, `findall`, `match`) hizalandı (`re.sub` desteklenmediği not edildi).
- **Etkileşimli Kartlar & `#libSrcModal`:** `+ import` (tekrar ekleme korumalı ve açık kart durumunu koruyan), `⚡ Örnek Aç`, `👁️ Kaynağı Gör` (sözdizimi vurgulu, kopyalanabilir ve yeni sekmede açılabilir modal) ve imlece kod ekleyen fonksiyon satırları eklendi.
- **Komut Paleti:** `📚 Kütüphaneler Panelini Aç` komutu eklendi.
- **Doğrulama:** JS sözdizimi, 191 DOM ID bütünlüğü, `locals(` = 0, 11 `pylab-*` `localStorage` anahtarı kontrolü, `PYLAB_MODULES` Skulpt 1.2.0 uyum taraması ve canlı tarayıcı testleri (`math`, `random`, `time`, `datetime`, `json`, `re`, `string`, `istatistik`, `matris`, `kripto`, `veriyapilari` ve `yardimci.py` → `ana.py` yerel `import`, 0 JS konsol hatası) geçti.

## 2026-12-19 (Faz 4 — Güvenli Uzak Erişim & Proje Yönetimi: `☁️ Uzak Erişim`)
- **Güvenlik Öncelikli Mimari:** GitHub PAT, SSH parolası, SSH özel anahtarı, FTP parolası ve köprü oturum jetonları **asla** `localStorage`’a yazılmaz (izinli 11 `pylab-*` anahtarı değişmedi). Panel içine kalıcı güvenlik bildirimi ve yerel olmayan şifresiz `http://` köprüleri için otomatik uyarı eklendi.
- **Etkinlik Çubuğu `☁️ Uzak Erişim` Görünümü:** 3 alt sekmeli yeni kenar çubuğu eklendi:
  - **🐙 GitHub (REST API v3):** Repo ağaç listeleme (`.py`, `.md`, `.txt`, `.json` vurgulu), Fine-Grained PAT yardım kutusu, dosya açma (`🐙` sekme ve Breadcrumbs rozeti), `➕ Yeni Dosya`, `🔄 Yenile (Pull)` ve Türkçe commit mesajlı `⬆️ Commit & Push` (UTF-8 güvenli Base64, `sha` güncelleme ve `409 Conflict` uyarısı).
  - **🔗 Bulut Linki:** GitHub `blob`→`raw`, GitHub Gist, Google Drive (`/file/d/<ID>`, `?id=<ID>`) ve OneDrive bağlantıları için akıllı URL çözümleyici + CORS engellerinde Türkçe açıklama ve tek tıkla köprü/yedek önerileri.
  - **🖥️ SSH / SFTP & FTP:** Canlı köprü durumu (`🟢 Köprü Aktif` / `⚪ Köprü Çevrimdışı`), uzak dizin gezgini (`..` üst dizin), dosya açma (`🖥️` rozeti), sunucuya kaydetme (`Ctrl+Alt+S`), SSH özel anahtar desteği ve `📖 Köprü Kurulumu` modalı.
- **İsteğe Bağlı Güvenlik Sertleştirilmiş Köprü (`bridge/`):** `bridge/server.js`, `bridge/package.json`, `bridge/README.md` ve `bridge/.gitignore` eklendi. `crypto.randomBytes(32)` RAM oturumları, 15 dk zaman aşımı, 2 MB dosya sınırı, sıralı işlem kuyruğu, katı SSRF koruması (`/api/fetch-url`), `ALLOWED_ORIGINS` CORS, hız sınırlayıcı, güvenlik başlıkları (`nosniff`, `DENY`, `no-store`) ve temiz Türkçe hata mesajları uygulandı.
- **Entegrasyon:** Komut Paleti’ne 4 yeni uzak erişim komutu, Durum Çubuğu’na aktif bağlantı göstergesi (`#stRemote`) ve `Ctrl+Alt+S` kısayolu (Kısayollar modalında belgeli) eklendi.
- **Doğrulama:** JS sözdizimi, `bridge/server.js` sözdizimi, 181 DOM ID bütünlüğü, `locals(` = 0, `localStorage` gizli bilgi taraması, UTF-8 Base64/URL/HTTP birim testleri, 11/11 SSRF engelleme testi ve canlı tarayıcı testleri (0 JS konsol hatası) geçti.

## 2026-12-19 (Faz 3 — Premium VS Code Cilası, Sınıf Araçları ve Kod Sağlık Puanı)
- **Hoş Geldiniz Sekmesi (`👋 Hoş Geldiniz`):** Etkinlik çubuğu, Komut Paleti veya tüm sekmeler kapatıldığında açılan VS Code tarzı karşılama ekranı eklendi (`pylab-welcome` ile başlangıç tercihi, hızlı işlemler, son dosyalar, 6 şablon kartı ve kısayol özeti).
- **Yazı Tipi Seçici (`pylab-font`):** Ayarlar ve Komut Paleti’ne `Cascadia Code`, `JetBrains Mono`, `Fira Code` ve `Consolas (Sistem)` seçenekleri eklendi (çevrimdışı uyumlu).
- **Zen / Sunum Modu (`Ctrl+K Z` / `⛶`):** Derslik projeksiyonu için tüm kenar/alt panelleri gizleyip editörü tam ekran yapar, yazı boyutunu geçici olarak `+2px` artırır ve sağ üstte `⛶ Zen Modundan Çık · Esc` hapını gösterir.
- **Kod Haritası (`<canvas>` Minimap — `pylab-minimap`):** Tema ve sözdizimi tonlarıyla uyumlu, tıklama/sürükleme ile kaydırılabilen ve açılıp kapatılabilen sağ kod haritası eklendi.
- **Linkle Paylaş (`🔗 #share=...`):** Aktif dosya adı ve kodu UTF-8 güvenli Base64URL biçiminde bağlantıya kodlanıp panoya kopyalanır; paylaşılan link açıldığında Türkçe karakterler korunarak otomatik yeni sekmede yüklenir ve hash temizlenir.
- **Lab Ödev Teslim Raporu (`📄`):** Öğrenci bilgileri (`pylab-student`), numaralı Python kodu, son konsol çıktısı ve Kod Sağlık Puanı özetini içeren yazdırılabilir PDF raporu eklendi.
- **Kod Sağlık Puanı & Tek Tıkla `✨ Düzelt`:** `🛡️ GÜVENLİK & ANALİZ` sekmesine `0–100` puan, `A+`–`D` harf notu, renkli ilerleme çubuğu ve çıplak `except:`, sabit parola/anahtar ile `eval(input(...))` bulguları için tek tıkla düzeltme (`✨ Düzelt`) eklendi.
- **Doğrulama:** JS sözdizimi, DOM ID bütünlüğü, `locals(` = 0, `#share=` Türkçe round-trip, Kod Sağlık Puanı / Quick Fix ve canlı tarayıcı testleri (6/6 PASS, 0 JS konsol hatası) geçti.

## 2026-12-18 (Faz 2 — VS Code Workbench, 12 Tema ve İleri Lab Araçları)
- **Arayüz (VS Code Workbench):** 36px Üst Başlık Çubuğu, 48px Sol Etkinlik Çubuğu, 4 görünümlü Kenar Çubuğu, canlı Breadcrumbs, varsayılan Alt Panel ↔ Sağ Panel ve 24px renkli Durum Çubuğu eklendi.
- **12 Tema:** Tüm workbench’i boyayan 12 VS Code teması eklendi.
- **Araçlar:** Komut Paleti (`Ctrl+Shift+P` / `F1`), Bul & Değiştir (`Ctrl+F` / `Ctrl+H`), Tüm Dosyalarda Ara (`Ctrl+Shift+F`), Anahat (Outline), 🛡️ Güvenlik & Kod Analizi, Sözcük Kaydırma (`Alt+Z`), Satır Çoğaltma (`Shift+Alt+↓`), Satır Taşıma (`Alt+↑/↓`), Klavye Kısayolları modalı.
- **Düzeltmeler:** Parametre İpuçları (`print(`) `autoPair` koruması, sınıf içi izleyici `_pb_snap`/`_pb_rec` düzenlemesi, Skulpt `super()` uyumu, Bul/Değiştir seçim döngüsü düzeltmesi.

## 2026-12-18 (Faz 1 — Çekirdek Standalone Lab IDE)
- PyLab Editör ilk sürüm (`index.html`): Skulpt 1.2.0 + JSZip tabanlı tek dosyalık Python lab IDE; editör motoru, dosya gezgini, 6 hazır lab şablonu, Konsol, Değişken İzleyici (`locals()` yok), Turtle Sahnesi, Satır Satır Açıklama, `.py` / `.zip` / JSON yedekleme.
