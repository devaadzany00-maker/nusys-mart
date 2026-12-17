import {
  HelpCircle,
  MessageCircle,
  Moon,
  ShoppingBag,
  Store,
  Sun,
} from "lucide-react";
import { STORE_NAME, STORE_PHONE_DISPLAY } from "../../data/productsCatalog";
import { buildQuickConsultWhatsAppUrl } from "../../lib/orderEngine";
import { useTheme } from "../../modules/theme/ThemeProvider";
import { PwaInstallButton } from "../PwaInstallButton";

export function LiquidGlassNav({
  cartCount,
  onOpenGuide,
}: {
  cartCount: number;
  onOpenGuide: () => void;
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="liquid-glass-nav-shell mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 liquid-glass-surface shadow-sm">
        <a
          href="#top"
          className="liquid-glass-nav-brand flex items-center gap-2.5"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white"
            aria-hidden="true"
          >
            <Store className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-text-main">
              {STORE_NAME}
            </span>
            <span className="hidden font-mono text-[10px] text-muted sm:block">
              {STORE_PHONE_DISPLAY}
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-4 whitespace-nowrap text-xs font-semibold text-text-sub xl:flex"
          aria-label="Navigasi halaman"
        >
          <a href="#tentang-toko" className="hover:text-text-main">
            Tentang Toko
          </a>
          <a href="#katalog-produk" className="hover:text-text-main">
            7 Aplikasi
          </a>
          <a href="#showroom" className="hover:text-text-main">
            Preview Layar
          </a>
          <a href="#arsitektur-3d" className="hover:text-text-main">
            Arsitektur 3D
          </a>
          <a href="#hemat-biaya" className="hover:text-text-main">
            Hitung Hemat
          </a>
          <a href="#pesan-online" className="hover:text-text-main">
            Pesan Online
          </a>
        </nav>

        <div className="liquid-glass-nav-actions flex items-center gap-2">
          <PwaInstallButton />
          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="Buka panduan pemesanan"
            className="nav-guide-button inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-text-main hover:bg-surface-2"
          >
            <HelpCircle className="h-4 w-4 text-primary-accent" />
            <span className="hidden md:inline">Cara Pesan</span>
          </button>

          <a
            href="#pesan-online"
            aria-label={`Pesanan, ${cartCount} item`}
            className="nav-cart-button inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="nav-cart-label">Pesanan</span>
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 font-mono text-[11px] tabular-nums">
              {cartCount}
            </span>
          </a>

          <a
            href={buildQuickConsultWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            aria-label={`Chat WhatsApp ${STORE_PHONE_DISPLAY}`}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl bg-success-soft px-3 py-2 text-xs font-semibold text-success-text hover:opacity-90 xl:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Tanya WA</span>
          </a>

          <button
            type="button"
            onClick={(event) =>
              toggleTheme({ x: event.clientX, y: event.clientY })
            }
            aria-label={
              theme === "dark"
                ? "Beralih ke mode terang"
                : "Beralih ke mode gelap"
            }
            className="nav-theme-button flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-text-main hover:bg-surface-2"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
