import { MessageCircle, Minus, Plus, Store } from "lucide-react";
import {
  PRODUCTS_CATALOG,
  STORE_HOURS,
  STORE_NAME,
  STORE_PHONE_DISPLAY,
} from "../data/productsCatalog";
import { STORE_FAQS } from "../data/storeGuides";
import { buildQuickConsultWhatsAppUrl } from "../lib/orderEngine";
import type { ProductId } from "../types/store";

export function FaqAndFooterSection({
  onSelectProduct,
}: {
  onSelectProduct: (id: ProductId) => void;
}) {
  return (
    <>
      <section
        id="faq"
        className="border-t border-border bg-surface-2/40 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mono-label text-primary-accent">Tanya Jawab Pembeli</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
            Pertanyaan yang Sering Ditanyakan Pemilik Usaha
          </h2>

          <div className="faq-grid mt-8 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
            {STORE_FAQS.map((item) => (
              <details
                key={item.q}
                className="faq-item group rounded-2xl border border-border bg-surface p-4 card-elevated"
              >
                <summary className="faq-question cursor-pointer list-none text-sm font-bold text-text-main">
                  <span>{item.q}</span>
                  <span aria-hidden="true" className="faq-toggle-icon">
                    <Plus className="faq-icon-plus h-4 w-4" />
                    <Minus className="faq-icon-minus h-4 w-4" />
                  </span>
                </summary>
                <p className="faq-answer mt-2.5 text-xs leading-relaxed text-text-sub">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-surface py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white"
                aria-hidden="true"
              >
                <Store className="h-5 w-5" />
              </span>
              <div>
                <p className="text-base font-bold text-text-main">
                  {STORE_NAME}
                </p>
                <p className="font-mono text-xs text-muted">
                  Aplikasi UMKM Sekali Bayar
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-text-sub">
              Toko resmi 7 aplikasi operasional UMKM Indonesia yang ringan,
              aman, ramah pengguna non-IT, dan berjalan tanpa biaya langganan
              bulanan.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="mono-label text-muted">Daftar 7 Aplikasi</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-text-sub">
              {PRODUCTS_CATALOG.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(p.id)}
                    className="hover:text-primary-accent hover:underline"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mono-label text-muted">Pemesanan &amp; Konsultasi</p>
            <p className="mt-3 font-mono text-base font-bold text-text-main tabular-nums">
              {STORE_PHONE_DISPLAY}
            </p>
            <p className="mt-1 text-xs text-muted">{STORE_HOURS}</p>
            <a
              href={buildQuickConsultWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp Resmi
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-border px-4 pt-6 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} {STORE_NAME}. Seluruh produk dijual
          sekali bayar untuk operasional UMKM Indonesia.
        </div>
      </footer>
    </>
  );
}
