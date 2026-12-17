import { useEffect, useState } from "react";
import { PRODUCTS_CATALOG } from "../../data/productsCatalog";
import { prefersReducedMotion } from "../../lib/webgl";
import type { ProductId } from "../../types/store";

export function SplitFlapHeadline({
  onSelectSector,
}: {
  onSelectSector?: (productId: ProductId) => void;
}) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setFlipping(true);
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % PRODUCTS_CATALOG.length);
        setFlipping(false);
      }, 180);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const current = PRODUCTS_CATALOG[index];

  return (
    <div className="hero-sector-picker mt-5">
      <div className="hero-sector-current-row flex flex-wrap items-center gap-3">
        <span className="text-sm font-semibold text-text-sub">
          Siap pakai untuk:
        </span>
        <button
          type="button"
          onClick={() => onSelectSector?.(current.id)}
          className="hero-sector-current group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-bold text-primary-accent transition-transform card-elevated"
          aria-live="polite"
        >
          <span
            className={`inline-block transition-all duration-200 ${
              flipping
                ? "-translate-y-1 opacity-20"
                : "translate-y-0 opacity-100"
            }`}
          >
            {current.sectorLabel}
          </span>
          <span className="rounded-md bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary-text">
            {current.name}
          </span>
        </button>
      </div>

      <div
        className="hero-sector-tabs mt-3 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Pilih sektor usaha"
      >
        {PRODUCTS_CATALOG.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === index}
            onClick={() => {
              setIndex(idx);
              onSelectSector?.(item.id);
            }}
            className={`min-h-[44px] rounded-lg px-3 py-1 font-sans text-xs font-semibold transition-colors ${
              idx === index
                ? "bg-primary text-white"
                : "border border-border bg-surface/80 text-muted hover:text-text-main"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
