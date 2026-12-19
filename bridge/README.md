# PyLab Uzak Erişim Köprü Servisi (`bridge/`)

PyLab Editör’ün kök `index.html` dosyası tamamen bağımsız ve kurulumsuzdur (GitHub API ve doğrudan bulut linkleri herhangi bir arka uç olmadan çalışır).

Bu isteğe bağlı Node.js köprü servisi yalnızca iki durum için kullanılır:
1. Tarayıcıdan doğrudan açılamayan **SFTP (SSH)** ve **FTP / FTPS** sunucularına bağlanmak.
2. Tarayıcının CORS politikası nedeniyle engellediği herkese açık **Google Drive / OneDrive** linklerini güvenli şekilde getirmek (`/api/fetch-url`).

## Kurulum ve Başlatma (3 Komut)

```bash
cd bridge
npm install
npm start
```

Varsayılan olarak yalnızca yerel bilgisayarda `http://127.0.0.1:8787` adresinde çalışır.

## Ortam Değişkenleri

| Değişken | Varsayılan | Açıklama |
|---|---|---|
| `PORT` | `8787` | Köprü servisinin dinleyeceği port |
| `HOST` | `127.0.0.1` | Dinlenen ağ arayüzü |
| `ALLOWED_ORIGINS` | `localhost:*`, `127.0.0.1:*`, `null`, `https://yigithanenez.github.io` | Virgülle ayrılmış izinli CORS kaynakları |
| `RATE_LIMIT_MAX` | `60` | IP başına dakikalık en fazla istek sayısı |

## Güvenlik Özellikleri

- **Kalıcı kimlik bilgisi saklanmaz:** Parola, SSH özel anahtarı veya oturum jetonları diske yazılmaz ve asla günlüğe (log) kaydedilmez.
- **15 dakika otomatik oturum zaman aşımı:** Hareketsiz SFTP/FTP bağlantıları bellekten ve ağdan otomatik kapatılır.
- **2 MB dosya sınırı:** `/api/read`, `/api/write` ve `/api/fetch-url` uç noktalarında maksimum 2 MB sınırı uygulanır.
- **SSRF koruması:** `/api/fetch-url` yalnızca `http://` ve `https://` şemalarına izin verir; `localhost`, `127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `::1` ve tüm özel/ayrılmış IP aralıklarını (yönlendirmeler ve DNS çözümlemesi dahil) engeller.
- **Güvenlik başlıkları & hız sınırı:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Cache-Control: no-store`, IP bazlı hız sınırlayıcı ve yığın izi sızdırmayan Türkçe hata mesajları.

## Canlı / Laboratuvar Sunucularında HTTPS Kullanımı

Köprü servisini kendi bilgisayarınız dışında bir laboratuvar sunucusunda yayınlayacaksanız **mutlaka HTTPS ters vekil (reverse proxy)** arkasında çalıştırın (ör. Nginx veya Caddy). Şifresiz HTTP bağlantıları parolaları ve SSH anahtarlarını ağda açık metin olarak taşır; PyLab Editör bu durumda otomatik güvenlik uyarısı gösterir.
