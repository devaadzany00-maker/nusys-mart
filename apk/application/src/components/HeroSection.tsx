import { ArrowDownRight, MessageCircle } from "lucide-react";
import { PRODUCTS_CATALOG } from "../data/productsCatalog";
import { buildQuickConsultWhatsAppUrl } from "../lib/orderEngine";
import type { ProductId } from "../types/store";
import { BeforeAfterComparison } from "./effects/BeforeAfterComparison";
import { MagneticButton } from "./effects/MagneticButton";
import { SplitFlapHeadline } from "./effects/SplitFlapHeadline";

export function HeroSection({
  onInspectProduct,
}: {
  onInspectProduct: (productId: ProductId) => void;
}) {
  return (
    <section
      id="top"
      className="hero-section border-b border-border bg-surface-2/50 pb-14 pt-10 sm:pb-16 sm:pt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="hero-copy lg:col-span-7">
            <p className="mono-label text-primary-accent">
              Perangkat kerja untuk usaha Indonesia
            </p>

            <h1 className="hero-title mt-3 max-w-3xl text-4xl font-bold leading-tight text-text-main sm:text-5xl">
              Aplikasi usaha yang bisa langsung dipakai, tanpa biaya bulanan.
            </h1>

            <p className="mt-4 max-w-[42rem] text-base leading-7 text-text-sub">
              Pilih sistem untuk kasir, stok, produksi, absensi, jadwal, dan
              pengelolaan properti. Bayar sekali, lalu gunakan di HP atau laptop
              dengan panduan di setiap halaman.
            </p>

            <SplitFlapHeadline onSelectSector={onInspectProduct} />

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#katalog-produk"
                className="hero-primary-cta inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-hover"
              >
                <span>Lihat 7 Aplikasi &amp; Harga</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <a
                href={buildQuickConsultWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="hero-secondary-cta inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-text-main hover:bg-surface-2"
              >
                <MessageCircle className="h-4 w-4 text-primary-accent" />
                <span>Tanya lewat WhatsApp</span>
              </a>
            </div>

            <dl className="hero-metrics mt-8 grid max-w-xl grid-cols-3 divide-x divide-border border-t border-border/80 pt-5">
              <div className="pr-3">
                <dt className="text-xs text-muted">Produk Siap Jual</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-text-main tabular-nums">
                  {PRODUCTS_CATALOG.length} Aplikasi
                </dd>
              </div>
              <div className="px-3">
                <dt className="text-xs text-muted">Harga Mulai</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-primary-accent tabular-nums">
                  Rp 49.000
                </dd>
              </div>
              <div className="pl-3">
                <dt className="text-xs text-muted">Biaya Bulanan</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-success-text tabular-nums">
                  Rp 0 / bln
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <BeforeAfterComparison />
          </div>
        </div>
      </div>
    </section>
  );
}
