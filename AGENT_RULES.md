# AGENT_RULES.md — PyLab Editör Proje Kuralları

1. **Arayüz dili Türkçe.** Tüm düğme, ipucu, hata, uyarı, rapor ve açıklama metinleri Türkçedir.
2. **Sıfır derleme / bağımsız `index.html`:** Uygulama, kökteki tek bir `index.html` dosyasıdır (derleme yok, bağımlılık yönetimi yok). `file://` ve GitHub Pages üzerinde doğrudan çalışmalıdır.
3. **Çevrimdışı PWA dosyaları:** `manifest.json`, `sw.js` ve `icons/` (`icon.svg`, `icon-192.png`, `icon-512.png`) yalnızca göreceli `./` yolları kullanır; `file://` üzerinde Service Worker kaydı sessizce atlanır.
4. **İsteğe bağlı köprü servisi (`bridge/`):** SFTP/FTP ve CORS engelli bulut linkleri için isteğe bağlı Node.js köprü servisi yalnızca `bridge/` klasöründe tutulur; kök statik siteyi kirletmez ve GitHub Pages’te gerekli değildir.
5. **Harici kütüphaneler (CDN):** Yalnızca Skulpt **1.2.0** (`skulpt.min.js`, `skulpt-stdlib.js`). ZIP dışa/içe aktarma **sıfır bağımlılıklı saf JS** motoruyla yapılır (JSZip CDN kaldırılmıştır).
6. **Skulpt 1.2.0 uyumu:** Kodda hiçbir yerde `locals()` çağrısı olmamalıdır. Değişken izleyici `globals()` + `collectFuncLocals` ile çalışır (`_pb_snap` / `_pb_rec` tek alt çizgiyle, sınıf name-mangling çakışması olmadan); çalıştırmadan önce `validateTraceSyntax` kullanılır.
7. **`fstrFix` korunur:** Her çalıştırma, izleme ve statik analiz `fstrFix(kod)` üzerinden geçer (f-string → `.format()` dönüşümü). Silinmez/bozulmaz.
8. **12 VS Code teması:** VS Code Dark+, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Catppuccin Mocha, Nord, Gruvbox Dark, Solarized Dark, GitHub Dark, VS Code Light+, GitHub Açık (`data-ctheme`). Tüm workbench bileşenlerini (etkinlik çubuğu, kenar çubuğu, sekmeler, editör, minimap, panel, durum çubuğu) günceller.
9. **Güvenlik ve sıfır kalıcı gizli bilgi:** GitHub PAT, SSH parolası, SSH özel anahtarı, FTP parolası ve köprü oturum jetonları **asla** `localStorage`’a yazılmaz. GitHub PAT yalnızca bellek + `sessionStorage` (`pylab-sess-gh-pat`) içinde tutulur ve sekme kapanınca veya bağlantıyı kesince silinir; SSH/FTP kimlik bilgileri ve `sessionId` yalnızca RAM’de tutulur.
10. **`localStorage` anahtarları** yalnızca `pylab-*` önekini kullanır ve 13 anahtarla sınırlıdır: `pylab-files`, `pylab-theme`, `pylab-fs`, `pylab-font`, `pylab-wrap`, `pylab-minimap`, `pylab-welcome`, `pylab-student`, `pylab-layout`, `pylab-split`, `pylab-sidebar`, `pylab-plugins`, `pylab-license` (ham lisans anahtarı metni dahi `localStorage`’a yazılmaz; yalnızca durum bayrağı saklanır). (`pyblok-*` anahtarları kullanılmaz.)
11. **Kapsam:** Yalnızca kod editörü ve laboratuvar deneyimi. Kitapçık, Blok Atölyesi, Algoritma Atölyesi, 50 Görev **eklenmez**.
12. `pyblok/index.html` salt okunur referanstır; silinmez, değiştirilmez.
13. Her değişiklikten sonra: JS sözdizimi (`index.html`, `sw.js`, `bridge/server.js`), `manifest.json` ve ikon doğrulaması, DOM ID bütünlüğü, `locals(` taraması (0 olmalı), `localStorage` gizli bilgi taraması, `CHANGELOG.md` ve `ROADMAP.md` güncellemesi.
14. Kullanıcıya verilen tüm raporlar Türkçe yazılır.
