import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { PRODUCTS_CATALOG } from "../data/productsCatalog";
import { formatRupiah } from "../lib/orderEngine";
import { emitParticleBurst } from "../lib/particleFeedback";
import type { ProductId, TierKey } from "../types/store";
import { ProductRealIcon } from "./ProductRealIcon";
import { ProductSkeletonOverlay } from "./ProductSkeletonOverlay";
import { LiquidDistortionPreview } from "./effects/LiquidDistortionPreview";

export function InteractiveShowroomSection({
  activeProductId,
  onSelectProduct,
  onAddToCart,
}: {
  activeProductId: ProductId;
  onSelectProduct: (id: ProductId) => void;
  onAddToCart: (productId: ProductId, tier: TierKey) => void;
}) {
  const [skeletonVisible, setSkeletonVisible] = useState(false);
  const [skeletonRevealing, setSkeletonRevealing] = useState(false);
  const transitionTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);
  const active =
    PRODUCTS_CATALOG.find((p) => p.id === activeProductId) ??
    PRODUCTS_CATALOG[0];

  useEffect(
    () => () => {
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
      if (revealTimer.current !== null)
        window.clearTimeout(revealTimer.current);
    },
    [],
  );

  const selectProduct = (productId: ProductId) => {
    if (productId === active.id) return;
    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
    }
    if (revealTimer.current !== null) window.clearTimeout(revealTimer.current);
    setSkeletonVisible(true);
    setSkeletonRevealing(false);
    onSelectProduct(productId);
    transitionTimer.current = window.setTimeout(() => {
      setSkeletonRevealing(true);
      revealTimer.current = window.setTimeout(
        () => setSkeletonVisible(false),
        160,
      );
    }, 300);
  };

  return (
    <section id="showroom" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono-label text-primary-accent">Pratinjau interaktif</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
            Intip Isi Layar &amp; Alur Kerja Tiap Aplikasi
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-text-sub">
            Klik salah satu dari 7 produk di bawah untuk melihat ringkasan
            metrik layar kerja, peran pengguna, dan fitur utamanya sebelum
            memesan.
          </p>
        </div>
      </div>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Pilih preview aplikasi"
      >
        {PRODUCTS_CATALOG.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={p.id === active.id}
            onClick={() => selectProduct(p.id)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              p.id === active.id
                ? "bg-primary text-white"
                : "border border-border bg-surface text-text-sub hover:bg-surface-2 hover:text-text-main"
            }`}
          >
            <ProductRealIcon
              icon={p.icon}
              className="product-app-icon h-5 w-5"
            />
            <span>{p.name}</span>
          </button>
        ))}
      </div>

      <div aria-busy={skeletonVisible} className="relative mt-6">
        <LiquidDistortionPreview triggerKey={active.id}>
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-border bg-surface p-6 lg:grid-cols-12 card-elevated">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <ProductRealIcon
                  icon={active.icon}
                  className="product-app-icon h-12 w-12"
                />
                <div>
                  <p className="mono-label text-muted">{active.sectorLabel}</p>
                  <h3 className="text-xl font-bold text-text-main">
                    {active.name}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-text-sub">
                {active.description}
              </p>
              <div className="mt-4 rounded-xl border border-border bg-bg p-3.5 text-xs text-text-sub">
                <p>
                  <strong className="text-text-main">Peran Akun:</strong>{" "}
                  {active.rolesSummary}
                </p>
                <p className="mt-1">
                  <strong className="text-text-main">Harga Mulai:</strong>{" "}
                  <span className="font-mono font-bold text-primary-accent tabular-nums">
                    {formatRupiah(active.prices.hemat)}
                  </span>{" "}
                  (Hemat) /{" "}
                  <span className="font-mono font-bold text-text-main tabular-nums">
                    {formatRupiah(active.prices.standar)}
                  </span>{" "}
                  (Standar)
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={(event) => {
                    onAddToCart(active.id, "standar");
                    emitParticleBurst({ x: event.clientX, y: event.clientY });
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-hover"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Tambah {active.name} ke Pesanan
                </button>
              </div>
            </div>

            {/* Simulasi Panel Aplikasi Nyata */}
            <div className="rounded-2xl border border-border bg-bg p-4 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                  <span className="ml-2 font-mono text-xs font-semibold text-text-main">
                    {active.previewTitle}
                  </span>
                </div>
                <span className="rounded-md bg-success-soft px-2 py-0.5 font-mono text-[10px] font-bold text-success-text">
                  PWA SIAP HP &amp; LAPTOP
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {active.previewMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border bg-surface p-3.5"
                  >
                    <p className="text-[11px] font-medium text-muted">
                      {m.label}
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-text-main tabular-nums">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-text-sub">{m.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-border bg-surface p-4">
                <p className="mono-label text-muted">Aksi Utama di Layar Ini</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {active.previewActions.map((act) => (
                    <span
                      key={act}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold text-text-main"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary-accent" />
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </LiquidDistortionPreview>
        {skeletonVisible && (
          <div
            className={`product-skeleton-layer product-skeleton-layer--detail${skeletonRevealing ? " is-revealing" : ""}`}
          >
            <ProductSkeletonOverlay />
          </div>
        )}
      </div>
    </section>
  );
}
