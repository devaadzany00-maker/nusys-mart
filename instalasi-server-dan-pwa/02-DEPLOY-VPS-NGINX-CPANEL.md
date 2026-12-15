# Deploy ke VPS Nginx, cPanel, atau Docker: AlurSuite

## cPanel Hosting
1. Jalankan `npm run build` di `leadingpage/apk/application`.
2. Kompres isi `dist/` menjadi ZIP, ekstrak ke `public_html/`, dan salin `configs/.htaccess` ke `public_html/`.

## VPS Ubuntu + Nginx
1. Salin `dist/` ke `/var/www/alursuite/dist` dan `configs/nginx-alursuite.conf` ke `/etc/nginx/sites-available/alursuite`.
2. Aktifkan situs dan pasang SSL gratis via Certbot (`sudo certbot --nginx -d alursuite.id`).

## Docker
Salin `configs/Dockerfile` dan `configs/nginx-docker.conf` ke `apk/application/`, lalu jalankan `docker build -t alursuite:latest .` dan `docker run -d -p 8080:80 alursuite:latest`.
