# CHANGELOG.md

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
