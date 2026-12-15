# Katalog 7 Produk & Arsitektur Efek Visual Anti-Slop: AlurSuite

## 1. Strategi Efek Visual (Fungsional, Bukan Pamer Kosong)
Menggabungkan 3 inspirasi teknologi (`react-three-fiber`, `liquid-glass`, `shadergradient`) dan 6 efek pilihan secara terukur agar tetap cepat, mudah dibaca, dan ramah aksesibilitas:

1. **ShaderGradient WebGL Canvas (Hero Background):** Gelombang mesh GLSL tenang dengan palet Warm Architect Paper (Terang) & Obsidian Ember (Gelap), otomatis berhenti saat di luar layar atau `prefers-reduced-motion`.
2. **Liquid Glass Floating Navbar (`liquid-glass-js` style):** Navigasi atas bening dengan SVG optical displacement (`feTurbulence` + `feDisplacementMap`) dan hairline specular border.
3. **Split-Flap Headline & Magnetic Type:** Judul mekanis berganti mulus menyebut ke-7 sektor usaha UMKM + tombol CTA dengan tarikan magnetik halus (`+-6px`).
4. **Before / After Hero Comparison:** Slider geser membandingkan cara lama (buku tulis, rumus Excel rusak, tagihan SaaS Rp 3 juta/tahun) vs AlurSuite (sekali bayar mulai Rp 49.000, server Rp 0/bulan).
5. **Spotlight Reveal Cards:** Katalog 7 produk dengan sorotan radial halus mengikuti kursor + ikon SVG warna asli tiap aplikasi.
6. **Liquid Distortion Showroom & 3D Exploded View (`@react-three/fiber`):** Simulator preview layar tiap produk bertransisi distorsi cair singkat, ditambah panggung 3D 4 lapisan arsitektur yang bisa diurai lewat slider `0%..100%`.

## 2. Skema Diskon Bundling Otomatis
- **1 - 2 Aplikasi:** Harga normal per paket (Hemat / Standar / Lengkap).
- **3 - 6 Aplikasi sekaligus:** Diskon bundling otomatis **15%**.
- **Semua 7 Aplikasi (Full Studio Pack):** Diskon bundling otomatis **25%**.
