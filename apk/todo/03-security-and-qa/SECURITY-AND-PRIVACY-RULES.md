# Security & Privacy Rules: AlurSuite Landing Page

- **Validasi Form Pemesanan (Zod):** Seluruh isian checkout (nama, nama usaha, nomor WA, email, daftar item keranjang) divalidasi ketat sebelum membuat tautan WhatsApp.
- **Tanpa Rahasia di Frontend:** Tidak ada API key berbayar atau `service_role` di kode klien (`SERVICE_ROLE_IN_SRC = 0`).
- **Header Keamanan (`public/_headers`):** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Content-Security-Policy`.
- **Privasi Data Pembeli:** Rincian pesanan hanya dikirim langsung ke WhatsApp resmi `+62 881-0123-69234` atas tindakan klik pengguna sendiri dan disimpan lokal di perangkat pembeli bila diinginkan.
