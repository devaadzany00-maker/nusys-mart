import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Layers,
  MessageCircle,
  Plus,
  Scale,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  PRODUCTS_CATALOG,
  STORE_ADDONS,
  STORE_PHONE_DISPLAY,
  TIER_META,
} from "../data/productsCatalog";
import {
  buildStoreOrderWhatsAppUrl,
  calculateCartTotals,
  formatRupiah,
  generateOrderCode,
  getProductById,
  readOrderHistory,
  removeOrderHistory,
  saveOrderHistory,
} from "../lib/orderEngine";
import { checkoutFormSchema } from "../lib/validators";
import type {
  AddonKey,
  CartItem,
  ProductId,
  SavedOrderRecord,
  TierKey,
} from "../types/store";
import { ProductRealIcon } from "./ProductRealIcon";
import { CheckoutProgress } from "./ProgressIndicators";
import { SwipeActionRow } from "./SwipeActionRow";
import { HoldToConfirmButton } from "./HoldToConfirmButton";
import { emitParticleBurst } from "../lib/particleFeedback";
import { TransitionPresence } from "./TransitionPresence";

export function OnlineOrderSection({
  cart,
  addons,
  wishlist,
  onAddOrUpdateItem,
  onRemoveItem,
  onSaveToWishlist,
  onRemoveFromWishlist,
  onToggleAddon,
  onSelectBundleAll,
}: {
  cart: CartItem[];
  addons: AddonKey[];
  wishlist: ProductId[];
  onAddOrUpdateItem: (productId: ProductId, tier: TierKey) => void;
  onRemoveItem: (productId: ProductId) => void;
  onSaveToWishlist: (productId: ProductId) => void;
  onRemoveFromWishlist: (productId: ProductId) => void;
  onToggleAddon: (addon: AddonKey) => void;
  onSelectBundleAll: (tier: TierKey) => void;
}) {
  const [customerName, setCustomerName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "transfer_bank">(
    "qris",
  );
  const [notes, setNotes] = useState("");
  const [touchedFields, setTouchedFields] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [lastOrder, setLastOrder] = useState<{
    code: string;
    url: string;
    message: string;
  } | null>(null);
  const [history, setHistory] = useState<SavedOrderRecord[]>(() =>
    readOrderHistory(),
  );
  const [selectedCartIds, setSelectedCartIds] = useState<ProductId[]>([]);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [toolbarMounted, setToolbarMounted] = useState(false);
  const [toolbarExiting, setToolbarExiting] = useState(false);
  const toolbarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedCartIds((selected) =>
      selected.filter((id) => cart.some((item) => item.productId === id)),
    );
  }, [cart]);

  const totals = calculateCartTotals(cart, addons);
  const fieldValidity = {
    customerName:
      checkoutFormSchema.shape.customerName.safeParse(customerName).success,
    businessName:
      checkoutFormSchema.shape.businessName.safeParse(businessName).success,
    customerPhone:
      checkoutFormSchema.shape.customerPhone.safeParse(customerPhone).success,
    customerEmail:
      checkoutFormSchema.shape.customerEmail.safeParse(customerEmail).success,
    notes: checkoutFormSchema.shape.notes.safeParse(notes).success,
  };
  const requiredFieldCount = [
    fieldValidity.customerName,
    fieldValidity.businessName,
    fieldValidity.customerPhone,
    fieldValidity.customerEmail,
  ].filter(Boolean).length;
  const checkoutProgress =
    cart.length === 0
      ? 0
      : requiredFieldCount === 4
        ? 100
        : 20 + requiredFieldCount * 15;
  const activeCheckoutStep =
    cart.length === 0
      ? 0
      : requiredFieldCount === 4
        ? 2
        : requiredFieldCount > 0
          ? 1
          : 0;
  const selectedCartItems = cart.filter((item) =>
    selectedCartIds.includes(item.productId),
  );
  const comparisonProducts = selectedCartItems.map((item) => ({
    product: getProductById(item.productId),
    tier: item.tier,
  }));

  useEffect(() => {
    toolbarRef.current?.toggleAttribute(
      "inert",
      selectedCartItems.length === 0,
    );
  }, [selectedCartItems.length]);

  useEffect(() => {
    if (selectedCartItems.length > 0) {
      setToolbarMounted(true);
      setToolbarExiting(false);
      return;
    }
    if (!toolbarMounted) return;
    setToolbarExiting(true);
    const timer = window.setTimeout(() => {
      setToolbarMounted(false);
      setToolbarExiting(false);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [selectedCartItems.length]);

  const toggleCartSelection = (productId: ProductId) => {
    setSelectedCartIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  };
  const markFieldTouched = (field: string) => {
    setTouchedFields((previous) =>
      previous.includes(field) ? previous : [...previous, field],
    );
  };

  const validateAndBuildOrder = () => {
    setError(null);
    if (cart.length === 0) {
      setError(
        "Pilih minimal 1 aplikasi terlebih dahulu sebelum mengirim pesanan.",
      );
      return null;
    }
    const parsed = checkoutFormSchema.safeParse({
      customerName,
      businessName,
      customerPhone,
      customerEmail,
      paymentMethod,
      notes,
    });
    if (!parsed.success) {
      setError(
        parsed.error.issues[0]?.message ?? "Periksa kembali data pemesan.",
      );
      return null;
    }
    const code = generateOrderCode();
    const built = buildStoreOrderWhatsAppUrl(code, parsed.data, cart, addons);
    const itemSummary = cart
      .map((c) => `${getProductById(c.productId).name} (${c.tier})`)
      .join(", ");
    const nextHistory = saveOrderHistory({
      orderCode: code,
      createdAt: new Date().toISOString(),
      customerName: parsed.data.customerName,
      businessName: parsed.data.businessName,
      itemSummary,
      grandTotal: built.totals.grandTotal,
      waUrl: built.url,
    });
    setHistory(nextHistory);
    setLastOrder({ code, url: built.url, message: built.message });
    emitParticleBurst({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.72,
    });
    return { code, ...built };
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateAndBuildOrder();
    if (!result) return;
    window.open(result.url, "_blank", "noopener,noreferrer");
  };

  const handleCopyOnly = async () => {
    const result = validateAndBuildOrder();
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(
        "Browser tidak mengizinkan salin otomatis. Silakan klik tombol WhatsApp langsung.",
      );
    }
  };

  return (
    <section id="pesan-online" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono-label text-primary-accent">
            Pemesanan Online Langsung
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
            Atur Keranjang &amp; Kirim Pesanan ke WhatsApp {STORE_PHONE_DISPLAY}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-text-sub">
            Susun satu atau beberapa aplikasi yang kamu butuhkan. Diskon
            bundling 15% (3-6 aplikasi) atau 25% (7 aplikasi) langsung terhitung
            otomatis.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectBundleAll("standar")}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-primary/40 bg-primary-soft px-4 py-2 text-xs font-bold text-primary-text hover:opacity-95"
        >
          <Layers className="h-4 w-4" />
          Pilih Semua 7 Aplikasi (-25%)
        </button>
      </div>

      <div className="mt-5">
        <CheckoutProgress
          activeStep={activeCheckoutStep}
          progress={checkoutProgress}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Kolom Kiri: Keranjang & Tambahan */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-2xl border border-border bg-surface p-5 card-elevated">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="flex items-center gap-2 text-base font-bold text-text-main">
                <ShoppingBag className="h-4 w-4 text-primary-accent" />
                Aplikasi di Pesanan Kamu ({cart.length})
              </h3>
              <span className="font-mono text-xs text-muted">
                {totals.bundleDiscountRate > 0
                  ? `Diskon ${Math.round(totals.bundleDiscountRate * 100)}% aktif`
                  : "Tambah 3 aplikasi untuk hemat 15%"}
              </span>
            </div>

            <TransitionPresence visible={cart.length > 0} delayMs={180}>
              <div className="mt-4 space-y-3">
                {cart.map((item) => {
                  const prod = getProductById(item.productId);
                  return (
                    <SwipeActionRow
                      key={item.productId}
                      actionCount={2}
                      actions={(close) => (
                        <>
                          <button
                            aria-label={
                              wishlist.includes(item.productId)
                                ? "Sudah di wishlist"
                                : "Simpan ke wishlist"
                            }
                            className="swipe-action-button text-primary-accent"
                            onClick={(event) => {
                              close();
                              onSaveToWishlist(item.productId);
                              onRemoveItem(item.productId);
                              emitParticleBurst({
                                x: event.clientX,
                                y: event.clientY,
                              });
                            }}
                            title="Simpan ke wishlist"
                            type="button"
                          >
                            <Bookmark aria-hidden="true" className="h-4 w-4" />
                          </button>
                          <HoldToConfirmButton
                            label={`hapus ${prod.name} dari pesanan`}
                            onConfirm={() => {
                              close();
                              onRemoveItem(item.productId);
                            }}
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </HoldToConfirmButton>
                        </>
                      )}
                      label={prod.name}
                      selected={selectedCartIds.includes(item.productId)}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-bg p-3.5">
                        <div className="flex items-center gap-3">
                          <input
                            aria-label={`Pilih ${prod.name}`}
                            checked={selectedCartIds.includes(item.productId)}
                            className="cart-item-select h-5 w-5 shrink-0"
                            onChange={() => toggleCartSelection(item.productId)}
                            type="checkbox"
                          />
                          <ProductRealIcon
                            icon={prod.icon}
                            className="h-10 w-10 rounded-lg"
                          />
                          <div>
                            <p className="text-sm font-bold text-text-main">
                              {prod.name}
                            </p>
                            <p className="text-xs text-muted">
                              {prod.sectorLabel}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Pilih paket ${prod.name}`}
                            value={item.tier}
                            onChange={(e) =>
                              onAddOrUpdateItem(
                                item.productId,
                                e.target.value as TierKey,
                              )
                            }
                            className="min-h-[40px] rounded-xl border border-border bg-surface px-2.5 py-1.5 text-xs font-semibold text-text-main"
                          >
                            {(["hemat", "standar", "lengkap"] as TierKey[]).map(
                              (t) => (
                                <option key={t} value={t}>
                                  {TIER_META[t].label} (
                                  {formatRupiah(prod.prices[t])})
                                </option>
                              ),
                            )}
                          </select>
                        </div>
                      </div>
                    </SwipeActionRow>
                  );
                })}
              </div>
            </TransitionPresence>

            <TransitionPresence enterDelayMs={180} visible={cart.length === 0}>
              <div className="mt-4 rounded-xl border border-dashed border-border bg-bg p-5 text-center empty-state-content">
                <p className="text-sm text-text-sub">
                  Keranjang masih kosong. Pilih aplikasi cepat di bawah:
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {PRODUCTS_CATALOG.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onAddOrUpdateItem(p.id, "standar")}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-main hover:bg-surface-2"
                    >
                      <Plus className="h-3.5 w-3.5 text-primary-accent" />
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            </TransitionPresence>

            {/* Quick Add Remaining Products */}
            {cart.length > 0 && cart.length < PRODUCTS_CATALOG.length && (
              <div className="mt-4 border-t border-border pt-4">
                <p className="text-xs font-semibold text-muted">
                  Tambah aplikasi lain ke pesanan ini:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PRODUCTS_CATALOG.filter(
                    (p) => !cart.some((c) => c.productId === p.id),
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onAddOrUpdateItem(p.id, "standar")}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-border bg-bg px-2.5 py-1 text-xs font-semibold text-text-main hover:bg-surface-2"
                    >
                      <Plus className="h-3.5 w-3.5 text-primary-accent" />
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="wishlist-section">
            <h3 className="text-sm font-bold text-text-main">Wishlist</h3>
            <TransitionPresence visible={wishlist.length > 0} delayMs={180}>
              <ul className="mt-3 space-y-2">
                {wishlist.map((productId) => {
                  const product = getProductById(productId);
                  return (
                    <li className="wishlist-item" key={productId}>
                      <ProductRealIcon
                        icon={product.icon}
                        className="h-9 w-9 rounded-lg"
                      />
                      <span className="min-w-0 flex-1 text-sm font-semibold text-text-main">
                        {product.name}
                      </span>
                      <button
                        className="min-h-[44px] px-3 text-xs font-semibold text-primary-accent"
                        onClick={() => {
                          onAddOrUpdateItem(productId, "standar");
                          onRemoveFromWishlist(productId);
                        }}
                        type="button"
                      >
                        Tambah
                      </button>
                      <button
                        aria-label={`Hapus ${product.name} dari wishlist`}
                        className="flex h-11 w-11 items-center justify-center text-danger-text"
                        onClick={() => onRemoveFromWishlist(productId)}
                        type="button"
                      >
                        <X aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </TransitionPresence>
            <TransitionPresence
              enterDelayMs={180}
              visible={wishlist.length === 0}
            >
              <p className="mt-3 rounded-xl border border-dashed border-border px-4 py-5 text-center text-sm text-muted empty-state-content">
                Wishlist masih kosong.
              </p>
            </TransitionPresence>
          </div>

          {/* Add-on Opsional */}
          <div className="rounded-2xl border border-border bg-surface p-5 card-elevated">
            <h3 className="text-sm font-bold text-text-main">
              Layanan Tambahan (Opsional)
            </h3>
            <div className="mt-3 space-y-2.5">
              {STORE_ADDONS.map((addon) => {
                const checked = addons.includes(addon.key);
                return (
                  <label
                    key={addon.key}
                    className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 ${
                      checked
                        ? "border-primary bg-primary-soft/40"
                        : "border-border bg-bg"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleAddon(addon.key)}
                        className="mt-1 h-4 w-4"
                      />
                      <div>
                        <p className="text-sm font-semibold text-text-main">
                          {addon.name}
                        </p>
                        <p className="text-xs text-muted">
                          {addon.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-bold text-text-main tabular-nums">
                      +{formatRupiah(addon.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Riwayat Pesanan Lokal */}
          {history.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-5 card-elevated">
              <h3 className="text-sm font-bold text-text-main">
                Riwayat Draf Pesanan di Perangkat Ini
              </h3>
              <div className="mt-3 space-y-2">
                {history.map((rec) => (
                  <SwipeActionRow
                    key={rec.orderCode}
                    actionCount={2}
                    actions={(close) => (
                      <>
                        <a
                          aria-label={`Buka draf ${rec.orderCode} di WhatsApp`}
                          className="swipe-action-button text-success-text"
                          href={rec.waUrl}
                          onClick={close}
                          rel="noreferrer"
                          target="_blank"
                          title="Buka WhatsApp"
                        >
                          <ExternalLink
                            aria-hidden="true"
                            className="h-4 w-4"
                          />
                        </a>
                        <HoldToConfirmButton
                          label={`hapus draf ${rec.orderCode}`}
                          onConfirm={() => {
                            close();
                            setHistory(removeOrderHistory(rec.orderCode));
                          }}
                        >
                          <Trash2 aria-hidden="true" className="h-4 w-4" />
                        </HoldToConfirmButton>
                      </>
                    )}
                    label={`draf ${rec.orderCode}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-bg px-3.5 py-2.5 text-xs">
                      <div>
                        <p className="font-mono font-bold text-primary-accent">
                          {rec.orderCode}
                        </p>
                        <p className="text-text-sub">
                          {rec.businessName} · {rec.itemSummary}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-text-main tabular-nums">
                          {formatRupiah(rec.grandTotal)}
                        </span>
                      </div>
                    </div>
                  </SwipeActionRow>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Kolom Kanan: Formulir Checkout */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="h-fit rounded-2xl border border-border bg-surface p-5 lg:col-span-5 card-elevated"
        >
          <h3 className="text-base font-bold text-text-main">
            Data Pemesan &amp; Ringkasan Bayar
          </h3>
          <p className="mt-1 text-xs text-muted">
            Paket file ZIP dan panduan akan dikirimkan ke email &amp; WhatsApp
            kamu setelah konfirmasi.
          </p>

          {error && (
            <div
              key={error}
              aria-live="polite"
              className="input-feedback-error mt-3 rounded-xl border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-xs font-semibold text-danger-text"
              role="alert"
            >
              {error}
            </div>
          )}

          <div className="mt-4 space-y-3">
            <div className="checkout-field-group">
              <label
                htmlFor="ord-name"
                className="checkout-field-label block text-xs font-semibold text-text-sub"
              >
                Nama Lengkap *
              </label>
              <div className="checkout-control-wrap mt-1">
                <input
                  id="ord-name"
                  aria-invalid={
                    touchedFields.includes("customerName") &&
                    !fieldValidity.customerName
                  }
                  className="checkout-field-control w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-main"
                  onBlur={() => markFieldTouched("customerName")}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Hendra Wijaya"
                  required
                  value={customerName}
                />
                {touchedFields.includes("customerName") &&
                  fieldValidity.customerName && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="checkout-valid-mark"
                      data-testid="valid-customerName"
                    />
                  )}
              </div>
            </div>

            <div className="checkout-field-group">
              <label
                htmlFor="ord-biz"
                className="checkout-field-label block text-xs font-semibold text-text-sub"
              >
                Nama Usaha / Toko *
              </label>
              <div className="checkout-control-wrap mt-1">
                <input
                  id="ord-biz"
                  aria-invalid={
                    touchedFields.includes("businessName") &&
                    !fieldValidity.businessName
                  }
                  className="checkout-field-control w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-main"
                  onBlur={() => markFieldTouched("businessName")}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Contoh: Apotek Sehat Bersama / Kost Melati"
                  required
                  value={businessName}
                />
                {touchedFields.includes("businessName") &&
                  fieldValidity.businessName && (
                    <CheckCircle2
                      aria-hidden="true"
                      className="checkout-valid-mark"
                      data-testid="valid-businessName"
                    />
                  )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="checkout-field-group">
                <label
                  htmlFor="ord-phone"
                  className="checkout-field-label block text-xs font-semibold text-text-sub"
                >
                  No. WhatsApp Kamu *
                </label>
                <div className="checkout-control-wrap mt-1">
                  <input
                    id="ord-phone"
                    aria-invalid={
                      touchedFields.includes("customerPhone") &&
                      !fieldValidity.customerPhone
                    }
                    className="checkout-field-control w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-main"
                    onBlur={() => markFieldTouched("customerPhone")}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0812..."
                    required
                    value={customerPhone}
                  />
                  {touchedFields.includes("customerPhone") &&
                    fieldValidity.customerPhone && (
                      <CheckCircle2
                        aria-hidden="true"
                        className="checkout-valid-mark"
                        data-testid="valid-customerPhone"
                      />
                    )}
                </div>
              </div>
              <div className="checkout-field-group">
                <label
                  htmlFor="ord-email"
                  className="checkout-field-label block text-xs font-semibold text-text-sub"
                >
                  Email Kirim File ZIP *
                </label>
                <div className="checkout-control-wrap mt-1">
                  <input
                    id="ord-email"
                    aria-invalid={
                      touchedFields.includes("customerEmail") &&
                      !fieldValidity.customerEmail
                    }
                    className="checkout-field-control w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-main"
                    onBlur={() => markFieldTouched("customerEmail")}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="nama@email.com"
                    required
                    type="email"
                    value={customerEmail}
                  />
                  {touchedFields.includes("customerEmail") &&
                    fieldValidity.customerEmail && (
                      <CheckCircle2
                        aria-hidden="true"
                        className="checkout-valid-mark"
                        data-testid="valid-customerEmail"
                      />
                    )}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="ord-pay"
                className="block text-xs font-semibold text-text-sub"
              >
                Metode Pembayaran Pilihan
              </label>
              <select
                id="ord-pay"
                value={paymentMethod}
                onChange={(e) =>
                  setPaymentMethod(e.target.value as "qris" | "transfer_bank")
                }
                className="mt-1 w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text-main"
              >
                <option value="qris">
                  QRIS (Semua E-Wallet &amp; Mobile Banking)
                </option>
                <option value="transfer_bank">
                  Transfer Bank (BCA / Mandiri / BRI)
                </option>
              </select>
            </div>

            <div className="checkout-field-group">
              <label
                htmlFor="ord-notes"
                className="checkout-field-label block text-xs font-semibold text-text-sub"
              >
                Catatan Tambahan (Opsional)
              </label>
              <div className="checkout-control-wrap mt-1">
                <textarea
                  id="ord-notes"
                  aria-invalid={
                    touchedFields.includes("notes") && !fieldValidity.notes
                  }
                  className="checkout-field-control w-full rounded-xl border border-border bg-bg px-3.5 py-2 text-sm text-text-main"
                  onBlur={() => markFieldTouched("notes")}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: minta bantu pasang di HP kasir besok pagi"
                  rows={2}
                  value={notes}
                />
                {touchedFields.includes("notes") && fieldValidity.notes && (
                  <CheckCircle2
                    aria-hidden="true"
                    className="checkout-valid-mark checkout-valid-mark--top"
                    data-testid="valid-notes"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Ringkasan Total */}
          <div className="mt-5 space-y-2 rounded-xl border border-border bg-bg p-4 text-xs">
            <div className="flex justify-between text-text-sub">
              <span>Subtotal Aplikasi</span>
              <span className="font-mono font-semibold tabular-nums">
                {formatRupiah(totals.itemsSubtotal)}
              </span>
            </div>
            {totals.bundleDiscountAmount > 0 && (
              <div className="flex justify-between font-semibold text-success-text">
                <span>
                  Diskon Bundling ({Math.round(totals.bundleDiscountRate * 100)}
                  %)
                </span>
                <span className="font-mono tabular-nums">
                  -{formatRupiah(totals.bundleDiscountAmount)}
                </span>
              </div>
            )}
            {totals.addonsSubtotal > 0 && (
              <div className="flex justify-between text-text-sub">
                <span>Layanan Tambahan</span>
                <span className="font-mono font-semibold tabular-nums">
                  +{formatRupiah(totals.addonsSubtotal)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-border pt-2.5 text-sm font-bold text-text-main">
              <span>Total Sekali Bayar</span>
              <span className="font-mono text-lg text-primary-accent tabular-nums">
                {formatRupiah(totals.grandTotal)}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-sm font-bold text-white hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" />
              Pesan Sekarang via WA ({STORE_PHONE_DISPLAY})
            </button>
            <button
              type="button"
              onClick={() => void handleCopyOnly()}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg px-4 py-2 text-xs font-semibold text-text-main hover:bg-surface-2"
            >
              {copied ? (
                <Check className="h-4 w-4 text-success" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? "Teks Pesanan Tersalin!" : "Salin Rincian Pesanan"}
            </button>
          </div>

          {lastOrder && (
            <div className="mt-4 rounded-xl border border-success/30 bg-success-soft p-3 text-xs text-success-text">
              <p className="font-bold">
                Pesanan {lastOrder.code} siap dikirim!
              </p>
              <p className="mt-1">
                Jika jendela WhatsApp tidak terbuka otomatis,{" "}
                <a
                  href={lastOrder.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline"
                >
                  klik tautan ini untuk mengirim ke {STORE_PHONE_DISPLAY}
                </a>
                .
              </p>
            </div>
          )}
        </form>
      </div>

      {toolbarMounted && (
        <div
          aria-hidden={selectedCartItems.length === 0}
          aria-label="Aksi untuk item terpilih"
          className={`floating-selection-toolbar${toolbarExiting ? " is-exiting" : ""}`}
          ref={toolbarRef}
          role="toolbar"
        >
          <span
            aria-label={`${selectedCartItems.length} item terpilih`}
            className="floating-selection-toolbar__count"
          >
            <span
              className="selection-count-value"
              key={selectedCartItems.length}
            >
              {selectedCartItems.length}
            </span>
          </span>
          <HoldToConfirmButton
            label={`hapus ${selectedCartItems.length} item terpilih`}
            onConfirm={() => {
              selectedCartItems.forEach((item) => onRemoveItem(item.productId));
              setSelectedCartIds([]);
            }}
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" />
          </HoldToConfirmButton>
          <button
            aria-label="Simpan pilihan ke wishlist"
            className="floating-selection-toolbar__action"
            onClick={(event) => {
              selectedCartItems.forEach((item) => {
                onSaveToWishlist(item.productId);
                onRemoveItem(item.productId);
              });
              emitParticleBurst({ x: event.clientX, y: event.clientY });
              setSelectedCartIds([]);
            }}
            type="button"
          >
            <Bookmark aria-hidden="true" className="h-4 w-4" />
            <span>Wishlist</span>
          </button>
          <button
            aria-label="Bandingkan pilihan"
            className="floating-selection-toolbar__action"
            onClick={() => setComparisonOpen(true)}
            type="button"
          >
            <Scale aria-hidden="true" className="h-4 w-4" />
            <span>Bandingkan</span>
          </button>
        </div>
      )}

      {comparisonOpen && (
        <div
          aria-label="Perbandingan pilihan"
          aria-modal="true"
          className="selection-comparison-backdrop"
          role="dialog"
        >
          <div className="selection-comparison-dialog">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <h3 className="text-base font-bold text-text-main">
                Perbandingan pilihan
              </h3>
              <button
                aria-label="Tutup perbandingan"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border"
                onClick={() => setComparisonOpen(false)}
                type="button"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted">
                    <th className="px-3 py-2 font-semibold">Sistem</th>
                    <th className="px-3 py-2 font-semibold">Paket</th>
                    <th className="px-3 py-2 text-right font-semibold">
                      Harga
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonProducts.map(({ product, tier }) => (
                    <tr
                      className="border-b border-border last:border-0"
                      key={product.id}
                    >
                      <th className="px-3 py-3 font-semibold text-text-main">
                        {product.name}
                      </th>
                      <td className="px-3 py-3 text-text-sub">
                        {TIER_META[tier].label}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums text-text-main">
                        {formatRupiah(product.prices[tier])}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
