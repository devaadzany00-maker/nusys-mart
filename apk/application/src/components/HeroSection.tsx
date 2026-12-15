import { ArrowDownRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { PRODUCTS_CATALOG, STORE_PHONE_DISPLAY } from '../data/productsCatalog'
import { buildQuickConsultWhatsAppUrl } from '../lib/orderEngine'
import type { ProductId } from '../types/store'
import { BeforeAfterComparison } from './effects/BeforeAfterComparison'
import { MagneticButton } from './effects/MagneticButton'
import { ShaderGradientCanvas } from './effects/ShaderGradientCanvas'
import { SplitFlapHeadline } from './effects/SplitFlapHeadline'

export function HeroSection({
  onInspectProduct,
}: {
  onInspectProduct: (productId: ProductId) => void
}) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border pb-16 pt-10 sm:pt-14">
      <ShaderGradientCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-primary-accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>SEKALI BAYAR · SERVER RP 0/BLN · SIAP PAKAI DI HP &amp; LAPTOP</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-text-main sm:text-5xl sm:leading-[1.12]">
              7 Aplikasi Operasional UMKM. Bayar Sekali, Pakai Selamanya.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-sub">
              Dari gudang pabrik, HRIS gaji fleksibel, kasir apotek FEFO, laundry kiloan, booking jadwal, kost/kontrakan, sampai stok reseller. Tanpa tagihan langganan bulanan, dilengkapi panduan bahasa awam di setiap halaman.
            </p>

            <SplitFlapHeadline onSelectSector={onInspectProduct} />

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                href="#katalog-produk"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-hover"
              >
                <span>Lihat 7 Aplikasi &amp; Harga</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={buildQuickConsultWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-border bg-surface/95 px-5 py-3 text-sm font-semibold text-text-main hover:bg-surface-2"
              >
                <MessageCircle className="h-4 w-4 text-success" />
                <span>Konsultasi {STORE_PHONE_DISPLAY}</span>
              </MagneticButton>
            </div>

            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3 border-t border-border/80 pt-5">
              <div>
                <dt className="text-xs text-muted">Produk Siap Jual</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-text-main tabular-nums">
                  {PRODUCTS_CATALOG.length} Aplikasi
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Harga Mulai</dt>
                <dd className="mt-0.5 text-xl font-extrabold text-primary-accent tabular-nums">
                  Rp 49.000
                </dd>
              </div>
              <div>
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
  )
}
