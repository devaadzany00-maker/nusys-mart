# Deploy Gratis Rp 0/Bulan di Cloudflare Pages: AlurSuite

1. Buka terminal di `leadingpage/apk/application`.
2. Jalankan `npm install` lalu `npm run build`.
3. Masuk ke [dash.cloudflare.com](https://dash.cloudflare.com) -> **Workers & Pages** -> **Create** -> **Pages** -> **Upload assets**.
4. Unggah folder `dist/` lalu klik **Deploy site**. File `_redirects`, `_headers`, `manifest.webmanifest`, dan `sw.js` sudah otomatis aktif.
5. Sambungkan domain toko sendiri (mis. `alursuite.id`) di tab **Custom domains** jika sudah punya domain.
