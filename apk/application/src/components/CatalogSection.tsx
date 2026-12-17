import { useEffect, useRef, useState } from "react";
import { Check, Eye, Layers, ShoppingBag } from "lucide-react";
import { PRODUCTS_CATALOG, TIER_META } from "../data/productsCatalog";
import { formatRupiah } from "../lib/orderEngine";
import { emitParticleBurst } from "../lib/particleFeedback";
import type {
  CartItem,
  ProductCategory,
  ProductId,
  TierKey,
} from "../types/store";
import { ProductRealIcon } from "./ProductRealIcon";
import { ProductSkeletonOverlay } from "./ProductSkeletonOverlay";

const CATEGORY_TABS: Array<{ key: "all" | ProductCategory; label: string }> = [
  { key: "all", label: "Semua (7)" },
  { key: "ritel_stok", label: "Ritel, Gudang & Apotek (3)" },
  { key: "jasa_reservasi", label: "Jasa, Laundry & Booking (2)" },
  { key: "tim_properti", label: "HRIS & Kost/Kontrakan (2)" },
];

export function CatalogSection({
  cart,
  onAddToCart,
  onSelectBundleAll,
  onInspectProduct,
}: {
  cart: CartItem[];
  onAddToCart: (productId: ProductId, tier: TierKey) => void;
  onSelectBundleAll: (tier: TierKey) => void;
  onInspectProduct: (productId: ProductId) => void;
}) {
  const [category, setCategory] = useState<"all" | ProductCategory>("all");
  const [displayedCategory, setDisplayedCategory] = useState<
    "all" | ProductCategory
  >("all");
  const [skeletonVisible, setSkeletonVisible] = useState(false);
  const [skeletonRevealing, setSkeletonRevealing] = useState(false);
  const [transitioningOut, setTransitioningOut] = useState(false);
  const replaceTimer = useRef<number | null>(null);
  const transitionTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);
  const [selectedTiers, setSelectedTiers] = useState<
    Record<ProductId, TierKey>
  >({
    alurscm: "standar",
    alurhr: "standar",
    alurapotek: "standar",
    alurlaundry: "standar",
    alurbooking: "standar",
    alurkost: "standar",
    alurstok: "standar",
  });

  const filtered =
    displayedCategory === "all"
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((p) => p.category === displayedCategory);

  useEffect(
    () => () => {
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
      if (replaceTimer.current !== null)
        window.clearTimeout(replaceTimer.current);
      if (revealTimer.current !== null)
        window.clearTimeout(revealTimer.current);
    },
    [],
  );

  const selectCategory = (nextCategory: "all" | ProductCategory) => {
    if (nextCategory === category) return;
    if (transitionTimer.current !== null) {
      window.clearTimeout(transitionTimer.current);
    }
    if (replaceTimer.current !== null)
      window.clearTimeout(replaceTimer.current);
    if (revealTimer.current !== null) window.clearTimeout(revealTimer.current);
    setCategory(nextCategory);
    setSkeletonVisible(false);
    setSkeletonRevealing(false);
    setTransitioningOut(true);
    replaceTimer.current = window.setTimeout(() => {
      setDisplayedCategory(nextCategory);
      setTransitioningOut(false);
      setSkeletonVisible(true);
      transitionTimer.current = window.setTimeout(() => {
        setSkeletonRevealing(true);
        revealTimer.current = window.setTimeout(
          () => setSkeletonVisible(false),
          160,
        );
      }, 300);
    }, 140);
  };

  return (
    <section
      id="katalog-produk"
      className="border-y border-border bg-surface-2/40 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label text-primary-accent">
              Katalog Resmi 7 Produk Siap Pakai
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
              Pilih Aplikasi Sesuai Jenis Usaha Kamu
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-text-sub">
              Setiap produk bisa dibeli satuan atau digabung sekaligus. Beli 3-6
              aplikasi hemat otomatis 15%, ambil semua 7 aplikasi hemat 25%.
            </p>
          </div>

          <div
            className="category-filter-strip flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter kategori produk"
          >
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={category === tab.key}
                onClick={() => selectCategory(tab.key)}
                className={`min-h-[42px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  category === tab.key
                    ? "bg-primary text-white"
                    : "border border-border bg-surface text-text-sub hover:text-text-main"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid 7 Produk dengan Spotlight Reveal */}
        <div
          aria-busy={skeletonVisible || transitioningOut}
          aria-label={skeletonVisible ? "Memuat katalog" : undefined}
          className={`catalog-product-grid mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3${transitioningOut ? " is-exiting" : ""}`}
        >
          {filtered.map((product) => {
            const tier = selectedTiers[product.id];
            const inCart = cart.find((c) => c.productId === product.id);

            return (
              <article
                key={product.id}
                className={`catalog-product-card flex flex-col justify-between border-b border-border bg-surface p-5${skeletonVisible ? " is-entering" : ""}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ProductRealIcon
                        icon={product.icon}
                        className="product-app-icon h-12 w-12 shrink-0"
                      />
                      <div>
                        <p className="mono-label text-muted">
                          {product.sectorLabel}
                        </p>
                        <h3 className="text-lg font-bold text-text-main">
                          {product.name}
                        </h3>
                      </div>
                    </div>
                    <span className="module-count-badge px-2.5 py-1">
                      {product.modulesCount} Modul
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-text-main">
                    {product.tagline}
                  </p>
                  <p className="mt-1.5 text-xs text-muted">
                    Cocok untuk: {product.targetAudience}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-text-sub">
                    {product.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["hemat", "standar", "lengkap"] as TierKey[]).map(
                      (tKey) => (
                        <button
                          key={tKey}
                          type="button"
                          onClick={() =>
                            setSelectedTiers((prev) => ({
                              ...prev,
                              [product.id]: tKey,
                            }))
                          }
                          className={`min-h-[44px] rounded-lg border px-2 py-2 text-center transition-colors ${
                            tier === tKey
                              ? "border-primary bg-primary-soft text-primary-text"
                              : "border-border bg-bg text-text-sub hover:bg-surface-2"
                          }`}
                        >
                          <span className="block text-[10px] font-bold uppercase">
                            {tKey}
                          </span>
                          <span className="mt-0.5 block font-mono text-xs font-bold tabular-nums">
                            {formatRupiah(product.prices[tKey])}
                          </span>
                        </button>
                      ),
                    )}
                  </div>

                  <p className="mt-2 text-[11px] text-muted">
                    {TIER_META[tier].shortNote}
                  </p>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product.id)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border bg-bg px-3 py-2 text-xs font-semibold text-text-main hover:bg-surface-2"
                    >
                      <Eye className="h-4 w-4 text-primary-accent" />
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={(event) => {
                        onAddToCart(product.id, tier);
                        emitParticleBurst({
                          x: event.clientX,
                          y: event.clientY,
                        });
                      }}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {inCart
                        ? `Perbarui (${inCart.tier})`
                        : "Tambah ke Pesanan"}
                    </button>
                  </div>
                </div>
                {skeletonVisible && (
                  <div
                    className={`product-skeleton-layer${skeletonRevealing ? " is-revealing" : ""}`}
                  >
                    <ProductSkeletonOverlay />
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Banner Paket Bundling 7 Aplikasi */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-surface p-6 card-elevated">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <span className="rounded-md bg-primary-soft px-2 py-0.5 font-mono text-[11px] font-bold text-primary-text">
                FULL STUDIO PACK · HEMAT OTOMATIS 25%
              </span>
              <h3 className="mt-1.5 text-lg font-bold text-text-main">
                Ambil Semua 7 Aplikasi Sekaligus untuk Multi-Usaha atau Agensi
                UMKM
              </h3>
              <p className="mt-1 text-xs text-text-sub">
                Dapatkan seluruh 7 aplikasi (AlurSCM, AlurHR, AlurApotek,
                AlurLaundry, AlurBooking, AlurKost, AlurStok) dalam satu pesanan
                dengan potongan harga otomatis 25%.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSelectBundleAll("standar")}
              className="min-h-[44px] rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-hover"
            >
              Bundling 7 Standar (-25%)
            </button>
            <button
              type="button"
              onClick={() => onSelectBundleAll("lengkap")}
              className="min-h-[44px] rounded-xl border border-border bg-bg px-4 py-2 text-xs font-bold text-text-main hover:bg-surface-2"
            >
              Bundling 7 Lengkap (-25%)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
