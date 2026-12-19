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

## Faz 8 — Gelecek Fikirler (başlanmadı)
- [ ] Öğretmen için laboratuvar ödev/otomatik test paketi içe aktarma
- [ ] Gerçek laboratuvar bilgisayarlarında (Edge/Chrome) çevrimdışı PWA saha testi
