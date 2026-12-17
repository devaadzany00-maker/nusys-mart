import {
  BookOpenCheck,
  FolderArchive,
  PhoneCall,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  STORE_HOURS,
  STORE_NAME,
  STORE_PHONE_DISPLAY,
} from "../data/productsCatalog";
import { buildQuickConsultWhatsAppUrl } from "../lib/orderEngine";

const STORE_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Beli Putus, Tanpa Jebakan Langganan",
    body: "Pemilik UMKM tidak perlu khawatir akun terkunci gara-gara lupa bayar tagihan bulanan. Bayar sekali, pakai terus untuk usaha sendiri.",
  },
  {
    icon: BookOpenCheck,
    title: "Panduan Bahasa Sehari-hari di Tiap Layar",
    body: "Dibuat khusus untuk pemilik toko, kasir, penjaga kost, dan staf packing non-IT. Setiap halaman punya tombol Panduan Halaman Ini.",
  },
  {
    icon: Smartphone,
    title: "Jalan di HP Android, iPhone & Laptop (PWA)",
    body: "Bisa langsung dipasang di layar utama HP tanpa Play Store dan tetap ringan di koneksi biasa, lengkap dengan mode Terang dan Gelap.",
  },
  {
    icon: FolderArchive,
    title: "Paket Serah Terima Lengkap & Rapi",
    body: "Kamu menerima kode aplikasi siap pakai, skrip database online gratis, panduan deploy Cloudflare/VPS/cPanel, serta dokumen lisensi.",
  },
];

export function StoreIntroSection() {
  return (
    <section id="tentang-toko" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mono-label text-primary-accent">Mengenal Toko Kami</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
            {STORE_NAME}: Perangkat Kerja UMKM yang Jujur, Ringan, dan Masuk
            Akal
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-sub">
            Kami membangun rangkaian aplikasi operasional khusus usaha kecil dan
            menengah di Indonesia. Setiap produk dipangkas dari kerumitan yang
            tidak perlu, diuji otomatis sebelum dikirim, dan dikalibrasi agar
            biaya server pembeli tetap Rp 0 per bulan.
          </p>

          <div className="mt-6 rounded-2xl border border-border bg-surface p-5 card-elevated">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary-text">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <p className="mono-label text-muted">
                  Kontak &amp; Pemesanan Resmi
                </p>
                <p className="text-lg font-bold text-text-main tabular-nums">
                  {STORE_PHONE_DISPLAY}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-text-sub">
              Jam layanan: {STORE_HOURS}. Melayani konsultasi pemilihan
              aplikasi, pembelian satuan atau bundling, serta bantuan pasang
              awal.
            </p>
            <a
              href={buildQuickConsultWhatsAppUrl("konsultasi toko Nusys Mart")}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
            >
              Hubungi Toko via WhatsApp
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {STORE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface p-5 card-elevated"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-primary-accent">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-text-main">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-sub">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
