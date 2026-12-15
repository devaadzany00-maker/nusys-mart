# AlurSuite: BSD - Behavior Specification Document (`Lucky-Kit`)

1. **Kontak Tujuan Terkunci:** Seluruh tautan pemesanan dan konsultasi wajib mengarah ke `https://wa.me/62881012369234` dengan label tampilan `+62 881-0123-69234`.
2. **Aturan Diskon Bundling:**
   - Jumlah produk unik di keranjang `< 3`: diskon `0%`.
   - Jumlah produk unik `3..6`: diskon otomatis `15%` dari subtotal produk.
   - Jumlah produk unik `7` (semua aplikasi): diskon otomatis `25%` dari subtotal produk.
3. **Kode Pesanan Unik:** Format `ORD-YYYYMMDD-XXXX` disertakan di pesan WhatsApp dan riwayat pesanan lokal.
4. **Degradasi Anggun WebGL:** Saat WebGL tidak tersedia (seperti di JSDOM/test atau GPU dibatasi) atau `prefers-reduced-motion: reduce`, komponen 3D dan shader menampilkan visual 2.5D SVG/CSS interaktif yang tetap berfungsi penuh.
