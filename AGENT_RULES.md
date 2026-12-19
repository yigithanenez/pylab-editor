# AGENT_RULES.md — PyLab Editör Proje Kuralları

1. **Arayüz dili Türkçe.** Tüm düğme, ipucu, hata, uyarı, rapor ve açıklama metinleri Türkçedir.
2. **Tek dosya:** Uygulama, kökteki tek bir `index.html` dosyasıdır (derleme yok, bağımlılık yönetimi yok). `file://` ve GitHub Pages üzerinde doğrudan çalışmalıdır.
3. **İsteğe bağlı köprü servisi (`bridge/`):** SFTP/FTP ve CORS engelli bulut linkleri için isteğe bağlı Node.js köprü servisi yalnızca `bridge/` klasöründe tutulur; kök statik siteyi kirletmez ve GitHub Pages’te gerekli değildir.
4. **Harici kütüphaneler (CDN):** Yalnızca Skulpt **1.2.0** (`skulpt.min.js`, `skulpt-stdlib.js`) ve JSZip 3.10.1 (artı çevrimdışı uyumlu isteğe bağlı monospace yazı tipleri).
5. **Skulpt 1.2.0 uyumu:** Kodda hiçbir yerde `locals()` çağrısı olmamalıdır. Değişken izleyici `globals()` + `collectFuncLocals` ile çalışır (`_pb_snap` / `_pb_rec` tek alt çizgiyle, sınıf name-mangling çakışması olmadan); çalıştırmadan önce `validateTraceSyntax` kullanılır.
6. **`fstrFix` korunur:** Her çalıştırma, izleme ve statik analiz `fstrFix(kod)` üzerinden geçer (f-string → `.format()` dönüşümü). Silinmez/bozulmaz.
7. **12 VS Code teması:** VS Code Dark+, One Dark Pro, Dracula, Monokai Pro, Tokyo Night, Catppuccin Mocha, Nord, Gruvbox Dark, Solarized Dark, GitHub Dark, VS Code Light+, GitHub Açık (`data-ctheme`). Tüm workbench bileşenlerini (etkinlik çubuğu, kenar çubuğu, sekmeler, editör, minimap, panel, durum çubuğu) günceller.
8. **Güvenlik ve sıfır kalıcı gizli bilgi:** GitHub PAT, SSH parolası, SSH özel anahtarı, FTP parolası ve köprü oturum jetonları **asla** `localStorage`’a yazılmaz. GitHub PAT yalnızca bellek + `sessionStorage` (`pylab-sess-gh-pat`) içinde tutulur ve sekme kapanınca veya bağlantıyı kesince silinir; SSH/FTP kimlik bilgileri ve `sessionId` yalnızca RAM’de tutulur.
9. **`localStorage` anahtarları** yalnızca `pylab-*` önekini kullanır ve 11 anahtarla sınırlıdır: `pylab-files`, `pylab-theme`, `pylab-fs`, `pylab-font`, `pylab-wrap`, `pylab-minimap`, `pylab-welcome`, `pylab-student`, `pylab-layout`, `pylab-split`, `pylab-sidebar`. (`pyblok-*` anahtarları kullanılmaz.)
10. **Kapsam:** Yalnızca kod editörü ve laboratuvar deneyimi. Kitapçık, Blok Atölyesi, Algoritma Atölyesi, 50 Görev **eklenmez**.
11. `pyblok/index.html` salt okunur referanstır; silinmez, değiştirilmez.
12. Her değişiklikten sonra: JS sözdizimi kontrolü, `bridge/server.js` kontrolü, DOM ID bütünlüğü, `locals(` taraması (0 olmalı), `localStorage` gizli bilgi taraması, `CHANGELOG.md` ve `ROADMAP.md` güncellemesi.
13. Kullanıcıya verilen tüm raporlar Türkçe yazılır.
