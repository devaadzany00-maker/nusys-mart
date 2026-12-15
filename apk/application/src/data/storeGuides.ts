import { STORE_PHONE_DISPLAY } from "./productsCatalog";

export interface StoreGuideSection {
  title: string;
  summary: string;
  steps: string[];
}

export interface StoreFaqItem {
  q: string;
  a: string;
}

export const BUYER_GUIDE_SECTIONS: StoreGuideSection[] = [
  {
    title: "Cara Memilih Aplikasi yang Tepat",
    summary:
      "Pilih aplikasi sesuai kegiatan harian utama usaha kamu. Jika punya lebih dari satu bidang usaha, kamu bisa mengambil 3 aplikasi atau langsung 7 aplikasi sekaligus untuk mendapat potongan bundling.",
    steps: [
      "Buka bagian Katalog 7 Produk lalu pilih kategori usaha kamu (Ritel & Stok, Jasa & Reservasi, atau Tim & Properti).",
      "Klik Bedah & Preview untuk melihat contoh layar dan daftar menu sebelum memesan.",
      "Pilih paket Hemat (1 perangkat offline), Standar (online gratis multi-HP), atau Lengkap (kode penuh + bantuan pasang awal).",
    ],
  },
  {
    title: "Cara Memesan Online ke WhatsApp Resmi",
    summary: `Pemesanan dikirim langsung ke admin toko di nomor ${STORE_PHONE_DISPLAY} tanpa perlu membuat akun atau menaruh data kartu kredit.`,
    steps: [
      "Klik Tambah ke Pesanan pada aplikasi yang kamu inginkan, lalu gulir ke bagian Pesan Online.",
      "Lengkapi nama, nama usaha, nomor WhatsApp aktif, dan email tujuan pengiriman paket file.",
      "Klik Pesan Sekarang via WhatsApp. Pesan berisi kode pesanan dan total harga langsung terbuka rapi di WhatsApp.",
    ],
  },
  {
    title: "Apa yang Kamu Terima Setelah Pembayaran",
    summary:
      "Paket file dikirim dalam format ZIP rapi ke email dan WhatsApp kamu beserta panduan bahasa sehari-hari.",
    steps: [
      "Folder aplikasi siap jalan di komputer maupun siap diunggah ke alamat web gratis.",
      "Panduan langkah demi langkah memasang di layar utama HP Android dan iPhone.",
      "Tombol Panduan Halaman Ini yang sudah tertanam di dalam setiap halaman aplikasi sehingga staf baru langsung bisa memakai.",
    ],
  },
];

export const STORE_FAQS: StoreFaqItem[] = [
  {
    q: "Benarkah cukup bayar sekali tanpa tagihan bulanan?",
    a: "Benar. Kamu membeli paket aplikasi secara putus. Tidak ada tagihan per bulan, tidak ada biaya per karyawan, dan aplikasi tetap milik usaha kamu selamanya.",
  },
  {
    q: "Bagaimana maksudnya biaya server Rp 0 per bulan?",
    a: "Untuk pemakaian 1 perangkat, data tersimpan langsung di perangkat kamu dengan tombol cadangan data 1 klik. Jika ingin online dan dipakai beberapa HP sekaligus, kami menyertakan panduan pasang di layanan gratis yang kapasitasnya sangat cukup untuk ribuan transaksi UMKM.",
  },
  {
    q: "Apakah saya harus paham pemrograman untuk memakainya?",
    a: "Tidak perlu. Seluruh menu memakai bahasa Indonesia sehari-hari dan setiap halaman dilengkapi tombol Panduan Halaman Ini. Jika ingin terima beres langsung online, kamu cukup menambahkan layanan Jasa Bantu Pasang saat memesan.",
  },
  {
    q: "Bisakah dipakai di HP Android dan iPhone seperti aplikasi biasa?",
    a: "Bisa. Semua ke-7 aplikasi sudah mendukung pemasangan langsung ke layar utama HP Android, iPhone, maupun laptop sehingga bisa dibuka layar penuh.",
  },
  {
    q: "Apa bedanya AlurSCM dengan AlurStok?",
    a: "AlurSCM cocok untuk pabrik kecil, konveksi, atau grosir yang butuh resep produksi, pesanan pembelian bahan, dan surat jalan lengkap. AlurStok jauh lebih ringkas dan cepat, dibuat khusus untuk reseller, dropshipper, dan penjual marketplace rumahan.",
  },
  {
    q: "Apakah AlurBooking hanya untuk barbershop saja?",
    a: "Tidak. Di dalam menu Pengaturan AlurBooking tersedia pilihan preset usaha yang bisa diganti kapan saja: Barbershop, Salon, Studio Foto, Klinik Kecil, atau Jasa Umum.",
  },
  {
    q: "Apakah ada potongan harga jika beli lebih dari satu aplikasi?",
    a: "Ada. Jika memasukkan 3 sampai 6 aplikasi berbeda ke keranjang, potongan 15 persen aktif otomatis. Jika mengambil seluruh 7 aplikasi sekaligus, potongan 25 persen langsung terhitung.",
  },
  {
    q: "Ke nomor mana saya harus menghubungi bila ingin bertanya dulu?",
    a: `Kamu bisa langsung chat admin resmi Nusys Mart di WhatsApp ${STORE_PHONE_DISPLAY} pada jam layanan Senin sampai Sabtu pukul 09.00 hingga 21.00 WIB.`,
  },
];
