import { useEffect, useState } from "react";
import { BuyerGuideDrawer } from "./components/BuyerGuideDrawer";
import { CatalogSection } from "./components/CatalogSection";
import { PageProgressBar } from "./components/ProgressIndicators";
import { FaqAndFooterSection } from "./components/FaqAndFooterSection";
import { HeroSection } from "./components/HeroSection";
import { InteractiveShowroomSection } from "./components/InteractiveShowroomSection";
import { OnlineOrderSection } from "./components/OnlineOrderSection";
import { SavingsCalculatorSection } from "./components/SavingsCalculatorSection";
import { StoreIntroSection } from "./components/StoreIntroSection";
import { ExplodedArchitecture3D } from "./components/effects/ExplodedArchitecture3D";
import { LiquidGlassNav } from "./components/effects/LiquidGlassNav";
import { PRODUCTS_CATALOG } from "./data/productsCatalog";
import { emitParticleBurst } from "./lib/particleFeedback";
import { ThemeProvider } from "./modules/theme/ThemeProvider";
import type { AddonKey, CartItem, ProductId, TierKey } from "./types/store";

function StorefrontContent() {
  const wishlistStorageKey = "nusys_mart_wishlist_v1";
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState<ProductId>("alurscm");
  const [cart, setCart] = useState<CartItem[]>([
    { productId: "alurstok", tier: "standar" },
  ]);
  const [addons, setAddons] = useState<AddonKey[]>([]);
  const [wishlist, setWishlist] = useState<ProductId[]>(() => {
    try {
      const saved = window.localStorage.getItem(wishlistStorageKey);
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed)
        ? parsed.filter((id): id is ProductId =>
            PRODUCTS_CATALOG.some((product) => product.id === id),
          )
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  const handleAddOrUpdateCart = (
    productId: ProductId,
    tier: TierKey,
    origin?: { x: number; y: number },
  ) => {
    setCart((prev) => {
      const exists = prev.some((item) => item.productId === productId);
      if (exists) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, tier } : item,
        );
      }
      return [...prev, { productId, tier }];
    });
    if (origin) emitParticleBurst(origin);
  };

  const handleRemoveCart = (productId: ProductId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleSaveToWishlist = (
    productId: ProductId,
    origin?: { x: number; y: number },
  ) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev : [...prev, productId],
    );
    if (origin) emitParticleBurst(origin);
  };

  const handleRemoveFromWishlist = (productId: ProductId) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const handleToggleAddon = (addon: AddonKey) => {
    setAddons((prev) =>
      prev.includes(addon) ? prev.filter((k) => k !== addon) : [...prev, addon],
    );
  };

  const handleSelectBundleAll = (tier: TierKey) => {
    setCart(PRODUCTS_CATALOG.map((p) => ({ productId: p.id, tier })));
    document
      .getElementById("pesan-online")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInspectProduct = (productId: ProductId) => {
    setActiveProductId(productId);
    document.getElementById("showroom")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-bg text-text-main">
      <PageProgressBar />
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <LiquidGlassNav
        cartCount={cart.length}
        onOpenGuide={() => setGuideOpen(true)}
      />
      <main id="main-content" tabIndex={-1}>
        <HeroSection onInspectProduct={handleInspectProduct} />
        <StoreIntroSection />
        <CatalogSection
          cart={cart}
          onAddToCart={(productId, tier) => {
            handleAddOrUpdateCart(productId, tier);
          }}
          onSelectBundleAll={handleSelectBundleAll}
          onInspectProduct={handleInspectProduct}
        />
        <InteractiveShowroomSection
          activeProductId={activeProductId}
          onSelectProduct={setActiveProductId}
          onAddToCart={(id, tier) => {
            handleAddOrUpdateCart(id, tier);
            document
              .getElementById("pesan-online")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <ExplodedArchitecture3D />
        <SavingsCalculatorSection />
        <OnlineOrderSection
          cart={cart}
          addons={addons}
          wishlist={wishlist}
          onAddOrUpdateItem={handleAddOrUpdateCart}
          onRemoveItem={handleRemoveCart}
          onSaveToWishlist={handleSaveToWishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
          onToggleAddon={handleToggleAddon}
          onSelectBundleAll={handleSelectBundleAll}
        />
        <FaqAndFooterSection onSelectProduct={handleInspectProduct} />
      </main>
      <BuyerGuideDrawer open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <StorefrontContent />
    </ThemeProvider>
  );
}
