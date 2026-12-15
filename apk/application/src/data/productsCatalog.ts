import type { AddonItem, ProductCatalogItem, TierKey } from "../types/store";

export const STORE_NAME = "Nusys Mart";
export const STORE_PHONE_DISPLAY = "+62 881-0123-69234";
export const STORE_PHONE_WA = "62881012369234";
export const STORE_HOURS = "Senin - Sabtu, 09.00 - 21.00 WIB";

export const TIER_META: Record<
  TierKey,
  { label: string; shortNote: string; included: string[] }
> = {
  hemat: {
    label: "Paket Hemat",
    shortNote: "Siap pakai di 1 perangkat (Mode Lokal / PWA)",
    included: [
      "Aplikasi siap pakai di HP Android, iPhone & Laptop (PWA)",
      "Panduan pakai bahasa awam di setiap halaman",
      "Cetak PDF, Ekspor Excel & Cadangan Data 1-Klik",
      "Lisensi pakai seumur hidup untuk 1 usaha",
    ],
  },
  standar: {
    label: "Paket Standar",
    shortNote: "Online multi-perangkat Rp 0/bulan + Multi-Staf",
    included: [
      "Semua isi Paket Hemat",
      "Skrip database online siap tempel (biaya server Rp 0/bulan)",
      "Panduan pasang online gratis di Cloudflare Pages",
      "Pemisahan akun Pemilik dan Staf operasional",
    ],
  },
  lengkap: {
    label: "Paket Lengkap",
    shortNote: "Kode penuh + Paket VPS/cPanel/Docker + Bantuan Awal",
    included: [
      "Semua isi Paket Standar",
      "File konfigurasi siap pakai untuk VPS Nginx, cPanel & Docker",
      "Pendampingan pasang awal via WhatsApp sampai jalan",
      "Bebas ubah nama usaha, logo, dan warna identitas sendiri",
    ],
  },
};

export const STORE_ADDONS: AddonItem[] = [
  {
    key: "deploy_live",
    name: "Jasa Bantu Pasang Online Sampai Live",
    description:
      "Tim kami bantu pasang ke server gratis Cloudflare & database online sampai siap buka di HP.",
    price: 50000,
  },
  {
    key: "custom_domain",
    name: "Setting Domain Usaha Sendiri",
    description:
      "Sambungkan alamat .com / .id milik usaha kamu (biaya beli domain terpisah).",
    price: 35000,
  },
];

export const SHADER_PALETTE = {
  light: {
    colorA: "#F6F5F1",
    colorB: "#E7E2D8",
    colorC: "#D97745",
  },
  dark: {
    colorA: "#0A0C10",
    colorB: "#161B26",
    colorC: "#9A3412",
  },
};

export const EXPLODED_LAYER_COLORS = [
  "#B4340C",
  "#1D4ED8",
  "#0F766E",
  "#334155",
];

export const PRODUCTS_CATALOG: ProductCatalogItem[] = [
  {
    id: "alurscm",
    name: "AlurSCM",
    sectorLabel: "PABRIK & GROSIR",
    folderSlug: "Supply Chain Management (SCM)",
    category: "ritel_stok",
    targetAudience: "Pabrik kecil, konveksi, produsen makanan & grosir UMKM",
    tagline:
      "Kendalikan bahan baku, produksi BOM, gudang, dan surat jalan dalam satu alur.",
    description:
      "Dirancang untuk produsen dan grosir yang ingin memantau pesanan pelanggan, pembelian bahan ke pemasok, resep produksi (BOM), stok rak gudang, hingga cetak PO dan Surat Jalan PDF tanpa bayar langganan ERP mahal.",
    modulesCount: 11,
    rolesSummary: "5 peran (Admin, Pembelian, Produksi, Gudang, Penjualan)",
    highlights: [
      "Peta alur rantai pasok interaktif dari pemasok sampai pengiriman",
      "Resep produksi (BOM) otomatis memotong bahan saat mulai produksi",
      "Pengunci anti stok minus dan cetak PO serta Surat Jalan PDF",
      "Dual mode Terang/Gelap + Panduan Halaman Ini di tiap modul",
    ],
    prices: { hemat: 50000, standar: 149000, lengkap: 249000 },
    accentRgb: "59 130 246",
    icon: {
      viewBox: "0 0 256 256",
      title: "AlurSCM",
      shapes: [
        {
          kind: "rect",
          x: 0,
          y: 0,
          width: 256,
          height: 256,
          rx: 52,
          fill: "#0A0F1E",
        },
        {
          kind: "path",
          fill: "#E5EAF5",
          fillRule: "evenodd",
          d: "M128 38L44 218H80L98 178H154L142 150H111L128 112L176 218H212L128 38Z",
        },
        {
          kind: "path",
          fill: "#3B82F6",
          d: "M122 140H174L160 124L178 110L214 152L178 194L160 180L174 164H122V140Z",
        },
      ],
    },
    previewTitle: "AlurSCM - Peta Alur Produksi & Gudang",
    previewMetrics: [
      { label: "Pesanan Aktif", value: "18 SO", note: "4 siap kirim hari ini" },
      {
        label: "Perintah Produksi",
        value: "6 WO",
        note: "Bahan baku tercukupi",
      },
      { label: "Peringatan Bahan", value: "3 SKU", note: "Siap cetak PO PDF" },
    ],
    previewActions: [
      "Cek Alur 17 Node",
      "Buat PO Pemasok PDF",
      "Cetak Surat Jalan",
    ],
  },
  {
    id: "alurhr",
    name: "AlurHR",
    sectorLabel: "TIM & GAJI HRIS",
    folderSlug: "hris",
    category: "tim_properti",
    targetAudience:
      "Kantor UMKM, toko bercabang, restoran & tim 5-100 karyawan",
    tagline:
      "Data karyawan, absensi harian, cuti, KPI, dan hitung gaji fleksibel tanpa rumus rusak.",
    description:
      "Semua urusan SDM dari rekrutmen, onboarding, absensi, pengajuan cuti, penilaian KPI, hingga penggajian dengan komponen tunjangan dan potongan yang bisa diubah-ubah fleksibel setiap bulan sesuai aturan perusahaan.",
    modulesCount: 10,
    rolesSummary: "Pemilik / HR Admin & Staf Karyawan",
    highlights: [
      "Komponen tunjangan, lembur, dan potongan gaji fleksibel per bulan",
      "Alur kerja HR lengkap: Rekrutmen, Absensi, Cuti, KPI sampai Slip Gaji",
      "Cetak Slip Gaji PDF rapi dan rekap penggajian Excel",
      "Panduan non-IT di setiap halaman agar admin baru cepat paham",
    ],
    prices: { hemat: 49000, standar: 99000, lengkap: 199000 },
    accentRgb: "13 148 136",
    icon: {
      viewBox: "0 0 256 256",
      title: "AlurHR",
      shapes: [
        {
          kind: "rect",
          x: 0,
          y: 0,
          width: 256,
          height: 256,
          rx: 52,
          fill: "#0D9488",
        },
        {
          kind: "rect",
          x: 52,
          y: 56,
          width: 34,
          height: 144,
          rx: 10,
          fill: "#FFFFFF",
        },
        {
          kind: "rect",
          x: 170,
          y: 96,
          width: 34,
          height: 104,
          rx: 10,
          fill: "#FFFFFF",
        },
        { kind: "circle", cx: 187, cy: 68, r: 18, fill: "#CCFBF1" },
        {
          kind: "path",
          fill: "#CCFBF1",
          d: "M86 114H142L126 98L140 84L184 128L140 172L126 158L142 142H86V114Z",
        },
      ],
    },
    previewTitle: "AlurHR - Penggajian Fleksibel & Absensi",
    previewMetrics: [
      { label: "Karyawan Aktif", value: "32 Orang", note: "30 hadir hari ini" },
      { label: "Cuti Menunggu", value: "2 Pengajuan", note: "1-klik setujui" },
      {
        label: "Gaji Bulan Ini",
        value: "Siap Hitung",
        note: "Potongan fleksibel",
      },
    ],
    previewActions: [
      "Atur Tunjangan & Potongan",
      "Rekap Absensi",
      "Cetak Slip Gaji PDF",
    ],
  },
  {
    id: "alurapotek",
    name: "AlurApotek",
    sectorLabel: "APOTEK & OBAT",
    folderSlug: "pos-apotek",
    category: "ritel_stok",
    targetAudience: "Apotek mandiri, toko obat resmi & klinik pratama",
    tagline:
      "Kasir POS apotek, verifikasi resep, racikan, dan kontrol kedaluwarsa obat FEFO.",
    description:
      "Memisahkan alur Apoteker dan Kasir secara rapi. Setiap penjualan obat otomatis memotong batch yang paling cepat kedaluwarsa (FEFO), memberi peringatan obat mendekati expired, dan mencetak struk resmi.",
    modulesCount: 10,
    rolesSummary: "Pemilik, Apoteker & Kasir",
    highlights: [
      "Pelacakan nomor batch dan tanggal kedaluwarsa otomatis (FEFO)",
      "Antrean verifikasi resep dokter dan catatan obat racikan",
      "Peringatan obat mendekati kedaluwarsa & saran reorder ke PBF",
      "Cetak struk penjualan PDF dan laporan omzet harian Excel",
    ],
    prices: { hemat: 49000, standar: 99000, lengkap: 229000 },
    accentRgb: "21 128 61",
    icon: {
      viewBox: "0 0 128 128",
      title: "AlurApotek",
      shapes: [
        {
          kind: "path",
          fill: "#15803D",
          fillRule: "evenodd",
          d: "M36 8H92A28 28 0 0 1 120 36V92A28 28 0 0 1 92 120H36A28 28 0 0 1 8 92V36A28 28 0 0 1 36 8ZM52 28H76V52H100V76H76V100H52V76H28V52H52Z",
        },
        { kind: "circle", cx: 94, cy: 34, r: 9, fill: "#F59E0B" },
      ],
    },
    previewTitle: "AlurApotek - Kasir FEFO & Verifikasi Resep",
    previewMetrics: [
      { label: "Transaksi Hari Ini", value: "47 Struk", note: "Tunai & QRIS" },
      { label: "Resep Antre", value: "3 Resep", note: "Menunggu racik" },
      { label: "Batch Dekat Exp", value: "4 Item", note: "Prioritas keluar" },
    ],
    previewActions: ["Buka Kasir POS", "Verifikasi Resep", "Cek Batch FEFO"],
  },
  {
    id: "alurlaundry",
    name: "AlurLaundry",
    sectorLabel: "LAUNDRY KILOAN",
    folderSlug: "laundry",
    category: "jasa_reservasi",
    targetAudience:
      "Laundry kiloan, laundry satuan, cuci sepatu & setrika rumahan",
    tagline:
      "Nota cepat per kg, pantau status cucian 4 tahap, dan kabari pelanggan lewat 1 klik WA.",
    description:
      "Hilangkan nota kertas hilang dan pelanggan yang bolak-balik bertanya cuciannya sudah jadi atau belum. Atur tarif per kg dan satuan, lacak status Diterima -> Proses -> Siap -> Diambil, dan kirim kabar via WhatsApp gratis.",
    modulesCount: 9,
    rolesSummary: "Pemilik Outlet & Kasir / Operator Laundry",
    highlights: [
      "Hitung otomatis berat per kg, layanan kilat/reguler, dan item satuan",
      "Pelacakan status cucian: Diterima, Proses, Siap Diambil, Selesai",
      "1-klik kirim nota & pengingat cucian siap via WhatsApp gratis",
      "Cetak nota PDF/thermal dan rekap omzet serta pengeluaran harian",
    ],
    prices: { hemat: 49000, standar: 99000, lengkap: 179000 },
    accentRgb: "3 105 161",
    icon: {
      viewBox: "0 0 128 128",
      title: "AlurLaundry",
      shapes: [
        {
          kind: "path",
          fill: "#0369A1",
          fillRule: "evenodd",
          d: "M36 8H92A28 28 0 0 1 120 36V92A28 28 0 0 1 92 120H36A28 28 0 0 1 8 92V36A28 28 0 0 1 36 8ZM64 28A36 36 0 1 0 64 100A36 36 0 1 0 64 28Z",
        },
        {
          kind: "path",
          fill: "#0369A1",
          d: "M36 68A28 28 0 0 0 92 68A14 14 0 0 1 64 68A14 14 0 0 0 36 68Z",
        },
        { kind: "circle", cx: 75, cy: 48, r: 8, fill: "#EAB308" },
      ],
    },
    previewTitle: "AlurLaundry - Nota Kiloan & Status Cucian",
    previewMetrics: [
      { label: "Sedang Diproses", value: "14 Nota", note: "68,5 kg aktif" },
      { label: "Siap Diambil", value: "5 Nota", note: "Siap kirim WA" },
      { label: "Belum Lunas", value: "Rp 185rb", note: "Tercatat per nota" },
    ],
    previewActions: ["Terima Cucian Baru", "Update ke Siap", "Kabari via WA"],
  },
  {
    id: "alurbooking",
    name: "AlurBooking",
    sectorLabel: "SALON & BOOKING",
    folderSlug: "booking",
    category: "jasa_reservasi",
    targetAudience:
      "Barbershop, salon kecantikan, studio foto, klinik kecil & servis",
    tagline:
      "Satu aplikasi jadwal staf & reservasi online yang jenis usahanya bisa diganti seketika.",
    description:
      "Dilengkapi 5 preset jenis usaha yang bisa diubah langsung dari Pengaturan. Mencegah jadwal bentrok antar staf, menyediakan halaman reservasi pelanggan, pengingat WA H-1, dan riwayat kunjungan pelanggan.",
    modulesCount: 10,
    rolesSummary: "Pemilik Usaha & Staf / Terapis / Kapster",
    highlights: [
      "Ganti jenis usaha bebas: Barbershop, Salon, Studio Foto, Klinik, atau Umum",
      "Papan jadwal per staf dengan pengunci anti jadwal bentrok",
      "Halaman formulir reservasi online siap dibagikan ke bio Instagram/WA",
      "Pengingat jadwal otomatis lewat WhatsApp & riwayat kunjungan pelanggan",
    ],
    prices: { hemat: 49000, standar: 99000, lengkap: 199000 },
    accentRgb: "180 60 12",
    icon: {
      viewBox: "0 0 128 128",
      title: "AlurBooking",
      shapes: [
        {
          kind: "path",
          fill: "#B43C0C",
          fillRule: "evenodd",
          d: "M36 8H92A28 28 0 0 1 120 36V92A28 28 0 0 1 92 120H36A28 28 0 0 1 8 92V36A28 28 0 0 1 36 8ZM40 36H88A12 12 0 0 1 100 48V88A12 12 0 0 1 88 100H40A12 12 0 0 1 28 88V48A12 12 0 0 1 40 36Z",
        },
        {
          kind: "path",
          fill: "#B43C0C",
          d: "M44 72L52 64L60 72L76 56L84 64L60 88Z",
        },
        { kind: "circle", cx: 44, cy: 50, r: 6, fill: "#EAB308" },
      ],
    },
    previewTitle: "AlurBooking - Jadwal Staf Anti Bentrok",
    previewMetrics: [
      { label: "Jadwal Hari Ini", value: "19 Sesi", note: "4 staf bertugas" },
      { label: "Slot Tersedia", value: "6 Jam", note: "Bisa dipesan online" },
      { label: "Pengingat H-1", value: "5 Pelanggan", note: "1-klik kirim WA" },
    ],
    previewActions: [
      "Ganti Preset Usaha",
      "Buka Jadwal Staf",
      "Salin Link Reservasi",
    ],
  },
  {
    id: "alurkost",
    name: "AlurKost",
    sectorLabel: "KOST & KONTRAKAN",
    folderSlug: "kost",
    category: "tim_properti",
    targetAudience:
      "Pemilik kost bulanan, kontrakan petakan & penjaga properti",
    tagline:
      "Peta kamar visual, tagihan bulanan 1-klik anti ganda, kuitansi PDF, dan pengingat jatuh tempo WA.",
    description:
      "Cocok untuk kost bulanan, kontrakan, maupun gabungan. Pantau kamar kosong/terisi/perbaikan, catat uang jaminan (deposit), buat seluruh tagihan bulanan dalam 1 klik dengan biaya tambahan fleksibel (listrik, air, parkir), dan kirim pengingat jatuh tempo via WhatsApp.",
    modulesCount: 10,
    rolesSummary: "Pemilik Kost & Penjaga / Pengelola",
    highlights: [
      "Peta visual kamar/unit (Kosong, Terisi, Perbaikan) otomatis berubah saat check-in/out",
      "Buat tagihan bulanan 1-klik anti ganda + dukungan cicilan & pelunasan",
      "Cetak Kuitansi Sewa PDF resmi + pengingat jatuh tempo WA lengkap nomor rekening",
      "Laporan laba bersih (pemasukan sewa dikurangi biaya operasional) & ekspor Excel",
    ],
    prices: { hemat: 49000, standar: 99000, lengkap: 199000 },
    accentRgb: "15 118 110",
    icon: {
      viewBox: "0 0 128 128",
      title: "AlurKost",
      shapes: [
        {
          kind: "path",
          fill: "#0F766E",
          fillRule: "evenodd",
          d: "M36 8H92A28 28 0 0 1 120 36V92A28 28 0 0 1 92 120H36A28 28 0 0 1 8 92V36A28 28 0 0 1 36 8ZM64 28L96 60V100H32V60Z",
        },
        {
          kind: "path",
          fill: "#0F766E",
          d: "M52 100V76A12 12 0 0 1 76 76V100Z",
        },
        { kind: "circle", cx: 64, cy: 48, r: 7, fill: "#EAB308" },
      ],
    },
    previewTitle: "AlurKost - Peta Kamar & Tagihan Bulanan",
    previewMetrics: [
      {
        label: "Tingkat Hunian",
        value: "14 / 16 Kamar",
        note: "2 kamar kosong",
      },
      {
        label: "Belum Lunas",
        value: "3 Penghuni",
        note: "Siap kirim pengingat WA",
      },
      {
        label: "Laba Bersih Bulan",
        value: "Rp 16,4 Jt",
        note: "Setelah biaya listrik/air",
      },
    ],
    previewActions: [
      "Buat Tagihan 1-Klik",
      "Kirim Pengingat WA",
      "Cetak Kuitansi PDF",
    ],
  },
  {
    id: "alurstok",
    name: "AlurStok",
    sectorLabel: "STOK RESELLER",
    folderSlug: "stok-gudang",
    category: "ritel_stok",
    targetAudience:
      "Reseller rumahan, dropshipper & seller Shopee, Tokopedia, TikTok Shop, WA",
    tagline:
      "Versi ringan AlurSCM: cek stok varian per rak, masuk/keluar cepat, dropship, dan restock WA.",
    description:
      "Semua fitur pabrik dipangkas agar super cepat dipakai lewat HP saat packing. Dilengkapi mode Reseller, Dropshipper, atau Gabungan; pesanan dropship tercatat rapi tanpa mengurangi stok fisik di rumah, plus peringatan stok rendah 1-klik pesan ke pemasok.",
    modulesCount: 10,
    rolesSummary:
      "Pemilik Toko & Staf Gudang / Packing (HPP bisa disembunyikan)",
    highlights: [
      "3 mode usaha: Reseller Stok Sendiri, Dropshipper, atau Gabungan",
      "Barang keluar multi-channel (Shopee, TikTok, Tokopedia, WA) + Slip Packing PDF",
      "Peringatan stok habis/menipis dikelompokkan per pemasok + 1-klik WA restock",
      "Pesanan dropship terpisah dari stok fisik rak + privasi harga modal untuk staf",
    ],
    prices: { hemat: 49000, standar: 99000, lengkap: 179000 },
    accentRgb: "29 78 216",
    icon: {
      viewBox: "0 0 128 128",
      title: "AlurStok",
      shapes: [
        {
          kind: "path",
          fill: "#1D4ED8",
          fillRule: "evenodd",
          d: "M32 8 H96 A24 24 0 0 1 120 32 V96 A24 24 0 0 1 96 120 H32 A24 24 0 0 1 8 96 V32 A24 24 0 0 1 32 8 Z M50 8 H78 V46 L64 32 L50 46 Z M28 68 H100 V80 H28 Z M28 90 H76 V102 H28 Z",
        },
        {
          kind: "path",
          fill: "#F59E0B",
          d: "M50 8 H78 V46 L64 32 L50 46 Z M86 90 H100 V102 H86 Z",
        },
      ],
    },
    previewTitle: "AlurStok - Packing Cepat & Restock WA",
    previewMetrics: [
      { label: "SKU Aktif di Rak", value: "124 SKU", note: "Anti stok minus" },
      { label: "Stok Menipis", value: "4 SKU", note: "1-klik pesan ke grosir" },
      {
        label: "Order Dropship",
        value: "7 Paket",
        note: "Stok fisik tetap aman",
      },
    ],
    previewActions: [
      "Catat Barang Keluar",
      "Cetak Slip Packing PDF",
      "Pesan Restock WA",
    ],
  },
];
