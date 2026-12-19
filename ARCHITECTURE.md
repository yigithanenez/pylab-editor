# ARCHITECTURE.md — PyLab Editör Mimarisi (Faz 5)

Tek dosya: `index.html` (HTML + CSS + JS, derleme yok, `file://` ve GitHub Pages uyumlu).
İsteğe bağlı köprü servisi: `bridge/` (`bridge/server.js`, `bridge/package.json`, `bridge/README.md`).

## VS Code Workbench Yerleşimi (`100vh`)

```
┌──────────── Üst Başlık Çubuğu (36px: Marka · Komut Paleti · Çalıştır/Durdur/İzle/Açıkla · 🔗 📄 ⛶ ? · Motor) ──┐
│Etkinlik│ Kenar Çubuğu (255px)  │ Sekmeler (👋 Hoş Geldiniz · 🐍 dosya.py · 🐙 repo.py ● × +) + Ara/Kaydır/Yerleşim│
│Çubuğu  │  📁 Gezgin + Anahat   │ Breadcrumbs (pylab-workspace / 🐙 owner/repo › dosya › class › def)            │
│ (48px) │  🔎 Tüm Dosyalarda Ara│ Editör + Sağ Kod Haritası (Canvas Minimap) / veya Hoş Geldiniz Ekranı          │
│ 📁 🔎  │  🧩 Şablon & Parçacık ├─────────────────────────── Sürüklenebilir Ayırıcı ─────────────────────────────┤
│ 🧩 📚  │  📚 Kütüphaneler      │ Panel (Varsayılan: Alt Panel ↔ Sağ Panel)                                      │
│ 🛡️ ☁️  │  🛡️ Güvenlik & Analiz │  🖥️ KONSOL · 🔎 DEĞİŞKEN İZLEYİCİ · 🐢 TURTLE · 🔍 AÇIKLAMA · 🛡️ GÜVENLİK      │
│ 👋 ⚙️  │  ☁️ Uzak Erişim       │                                                                                │
├────────┴───────────────────────┴────────────────────────────────────────────────────────────────────────────────┤
│ VS Code Durum Çubuğu (24px renkli: PyLab · ✖/⚠ · Yerleşim · 🐙/🖥️ Uzak │ Satır/Sütun · UTF-8 · Tema · Python 3) │
└─────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```
- **Zen / Sunum Modu (`Ctrl+K Z` / `⛶`):** Başlık, etkinlik, kenar çubuğu, panel ve durum çubuğunu gizleyip editörü tam ekran yapar, yazı boyutunu geçici olarak `+2px` artırır ve sağ üstte `⛶ Zen Modundan Çık · Esc` hapını gösterir.

## Modül Haritası (`<script>` içi sırayla)

| Modül | Açıklama |
|---|---|
| `fstrFix`, `fstrFields`, `convert` | f-string → `.format()` uyumluluk katmanı (Skulpt 1.2.0) |
| `$`, `$$`, `esc`, `store` | DOM ve `localStorage` JSON yardımcıları (`pylab-*`) |
| `hl`, `hlString` | Sözdizimi renklendirme (f-string iç ifadeleri ve eşleşen parantez dahil) |
| `THEMES`, `THEME_NAMES`, `FONT_FAMILIES`, `trFold` | 12 VS Code teması, 4 monospace yazı tipi, Türkçe arama katlama |
| `PYLAB_MODULES`, `pylabSkulptRead`, `clearCachedUserModules` | Yerleşik saf Python 3 modülleri (`istatistik`, `matris`, `kripto`, `veriyapilari` + Skulpt 1.2.0 `json` uyumluluk katmanı) ve çalışma alanı `.py` dosyalarından canlı `import` çözümleyici |
| `LIBS`, `HINTS`, `askInput`, `runPython`, `stopPython` | Skulpt 1.2.0 çalıştırıcı, interaktif `input()`, Turtle (`#stageK`), son konsol çıktısı yakalama |
| `AC_KW/AC_BI/AC_METHODS`, `SIG_HELP`, `parseUserSymbols`, `findActiveCall`, `findMatchingBracket` | IntelliSense, Türkçe parametre ipuçları, eşleşen parantez |
| `caretCoordsFor`, `ensureWrapMirror`, **`createCodeIDE`** | Sözcük kaydırma, otomatik çift koruması, satır çoğaltma (`Shift+Alt+↓`), satır taşıma (`Alt+↑/↓`), `Ctrl+/`, çok satırlı `Tab`, hata satırı vurgusu |
| Hoş Geldiniz (`#welcomeView`), Dosya Modeli, Uzak Dosya İkonları, Anahat & Breadcrumbs | `WELCOME_ID` sanal sekmesi (`pylab-welcome`), `pylab-files`, `fileIcon`/`openRemoteTab`, `parseOutline`, canlı konum izi |
| `analyzePython`, `computeHealthScore`, `applyQuickFix`, `renderAnalysisViews` | 🛡️ Python statik güvenlik & kalite analizcisi, `0–100` (`A+`–`D`) Kod Sağlık Puanı Kartı ve tek tıkla `✨ Düzelt` |
| Kod Haritası (`renderMinimap`, `bindMinimap`) | `<canvas>` tabanlı tema uyumlu sağ minimap + tıklama/sürükleme ile kaydırma (`pylab-minimap`) |
| Paylaşım & Ödev Raporu (`encodeSharePayload`, `decodeSharePayload`, `checkShareHash`, `generateLabReport`) | UTF-8 güvenli Base64URL `#share=...` link paylaşımı ve yazdırılabilir PDF Lab Ödev Teslim Raporu (`pylab-student`) |
| Bul & Değiştir (`#findBox`), Tüm Dosyalarda Ara, Komut Paleti (`#cmdModal`), Kısayollar (`#keyModal`), Zen Modu (`toggleZen`) | `Ctrl+F`/`Ctrl+H`, `Ctrl+Shift+F`, `Ctrl+Shift+P`/`F1`, `Ctrl+K Z` / `Ctrl+K` |
| Değişken İzleyici (`probeSkulptTraceCaps`, `collectFuncLocals`, `validateTraceSyntax`, `instrumentPythonForTrace`, `runTrace`, `renderTraceStep`) | Skulpt 1.2.0 güvenli adım adım izleyici (**`locals()` yok**, `globals()` + `_pb_snap`/`_pb_rec`) |
| `explainLine`, `explainCode`, `TEMPLATES`, `SNIPPETS` | Satır satır Türkçe açıklama, 6 hazır lab şablonu ve 8 hızlı parçacık |
| **📚 Kütüphaneler** (`LIBRARY_CATALOG`, `getWorkspaceLibCategory`, `renderLibraries`, `insertImportStatement`, `openLibraryExample`, `openLibrarySource`) | 5 kategorili aranabilir kütüphane gezgini (`Standart` / `Gelişmiş` / `Yerel` rozetleri), `+ import`, `⚡ Örnek Aç`, `👁️ Kaynağı Gör` (`#libSrcModal`) ve tıklanabilir fonksiyon parçacıkları |
| **☁️ Uzak Erişim** (`remoteState`, `connectGithub`, `performGithubPush`, `resolveCloudUrl`, `fetchCloudLink`, `checkBridgeHealth`, `connectSsh`, `saveActiveSshFile`, `disconnectAllRemote`) | GitHub REST API v3 (okuma/yazma, `sha`, 409 çakışma koruması), Bulut Linki akıllı çözümleyici ve CORS yedeği, SFTP/FTP köprü istemcisi (`Ctrl+Alt+S`), `#ghCommitModal` ve `#bridgeModal` |

## İsteğe Bağlı Köprü Servisi (`bridge/server.js`)
- `GET /api/health` — sürüm ve sağlık durumu (`{ ok: true, version: "1.0.0" }`).
- `POST /api/connect`, `/api/list`, `/api/read`, `/api/write`, `/api/disconnect` — `crypto.randomBytes(32)` bellek içi oturum anahtarı, 15 dk otomatik zaman aşımı, 2 MB dosya sınırı, sıralı işlem kuyruğu.
- `POST /api/fetch-url` — CORS engelli herkese açık bulut linkleri için katı SSRF korumalı yardımcı.
- `ALLOWED_ORIGINS`, güvenlik başlıkları (`nosniff`, `DENY`, `no-store`) ve bellek içi hız sınırlayıcı.

## Kalıcı Veriler (`localStorage` & `sessionStorage`)
- **`localStorage` (yalnızca ayarlar ve yerel kodlar):** `pylab-files`, `pylab-theme`, `pylab-fs`, `pylab-font`, `pylab-wrap`, `pylab-minimap`, `pylab-welcome`, `pylab-student`, `pylab-layout`, `pylab-split`, `pylab-sidebar`.
- **`sessionStorage` (sekme kapanınca otomatik silinir):** `pylab-sess-gh-pat`.
- **Yalnızca RAM:** SSH/FTP parolaları, özel anahtarlar, köprü `sessionId` ve uzak dosya meta verileri.
