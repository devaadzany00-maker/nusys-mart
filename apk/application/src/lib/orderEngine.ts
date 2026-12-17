import {
  PRODUCTS_CATALOG,
  STORE_ADDONS,
  STORE_NAME,
  STORE_PHONE_WA,
  TIER_META,
} from "../data/productsCatalog";
import type {
  AddonKey,
  CartItem,
  CartTotals,
  OrderCheckoutInput,
  ProductCatalogItem,
  ProductId,
  SavedOrderRecord,
} from "../types/store";

const ORDERS_HISTORY_KEY = "alursuite_order_history_v1";

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(safe);
}

export function getProductById(id: ProductId): ProductCatalogItem {
  const found = PRODUCTS_CATALOG.find((p) => p.id === id);
  if (!found) throw new Error(`Produk ${id} tidak ditemukan`);
  return found;
}

export function calculateCartTotals(
  items: CartItem[],
  addons: AddonKey[],
): CartTotals {
  const uniqueIds = new Set(items.map((item) => item.productId));
  const itemsSubtotal = items.reduce((sum, item) => {
    const prod = getProductById(item.productId);
    return sum + prod.prices[item.tier];
  }, 0);

  const uniqueProductCount = uniqueIds.size;
  const bundleDiscountRate =
    uniqueProductCount >= PRODUCTS_CATALOG.length
      ? 0.25
      : uniqueProductCount >= 3
        ? 0.15
        : 0;

  const bundleDiscountAmount = Math.round(itemsSubtotal * bundleDiscountRate);
  const addonsSubtotal = addons.reduce((sum, key) => {
    const found = STORE_ADDONS.find((a) => a.key === key);
    return sum + (found ? found.price : 0);
  }, 0);

  const grandTotal = Math.max(
    0,
    itemsSubtotal - bundleDiscountAmount + addonsSubtotal,
  );

  return {
    itemsSubtotal,
    uniqueProductCount,
    bundleDiscountRate,
    bundleDiscountAmount,
    addonsSubtotal,
    grandTotal,
  };
}

export function generateOrderCode(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `ORD-${y}${m}${d}-${rand}`;
}

export function buildStoreOrderMessage(
  orderCode: string,
  input: OrderCheckoutInput,
  items: CartItem[],
  addons: AddonKey[],
): string {
  const totals = calculateCartTotals(items, addons);
  const itemLines = items.map((item, idx) => {
    const prod = getProductById(item.productId);
    const price = prod.prices[item.tier];
    return `${idx + 1}. ${prod.name} (${TIER_META[item.tier].label}) - ${formatRupiah(price)}`;
  });

  const addonLines = addons
    .map((key) => {
      const addon = STORE_ADDONS.find((a) => a.key === key);
      return addon
        ? `- Tambahan: ${addon.name} (${formatRupiah(addon.price)})`
        : "";
    })
    .filter(Boolean);

  const lines = [
    `Halo ${STORE_NAME}, saya ingin memesan aplikasi UMKM berikut:`,
    `Kode Pesanan: ${orderCode}`,
    "",
    "Data Pemesan:",
    `- Nama: ${input.customerName.trim()}`,
    `- Nama Usaha: ${input.businessName.trim()}`,
    `- No. WhatsApp: ${input.customerPhone.trim()}`,
    `- Email Kirim Paket: ${input.customerEmail.trim()}`,
    `- Metode Bayar Pilihan: ${input.paymentMethod === "qris" ? "QRIS" : "Transfer Bank"}`,
    "",
    "Rincian Aplikasi:",
    ...itemLines,
    ...addonLines,
    "",
    `Subtotal Aplikasi: ${formatRupiah(totals.itemsSubtotal)}`,
    totals.bundleDiscountAmount > 0
      ? `Diskon Bundling (${Math.round(totals.bundleDiscountRate * 100)}%): -${formatRupiah(totals.bundleDiscountAmount)}`
      : "",
    totals.addonsSubtotal > 0
      ? `Tambahan Layanan: ${formatRupiah(totals.addonsSubtotal)}`
      : "",
    `Total Pembayaran: ${formatRupiah(totals.grandTotal)}`,
    input.notes.trim() ? `Catatan: ${input.notes.trim()}` : "",
    "",
    "Mohon kirimkan instruksi pembayaran agar paket bisa segera diproses. Terima kasih.",
  ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));

  return lines.join("\n");
}

export function buildStoreOrderWhatsAppUrl(
  orderCode: string,
  input: OrderCheckoutInput,
  items: CartItem[],
  addons: AddonKey[],
): { url: string; message: string; totals: CartTotals } {
  const totals = calculateCartTotals(items, addons);
  const message = buildStoreOrderMessage(orderCode, input, items, addons);
  const url = `https://wa.me/${STORE_PHONE_WA}?text=${encodeURIComponent(message)}`;
  return { url, message, totals };
}

export function buildQuickConsultWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Halo ${STORE_NAME}, saya ingin tanya lebih lanjut soal ${topic}.`
    : `Halo ${STORE_NAME}, saya ingin konsultasi memilih aplikasi yang cocok untuk usaha saya.`;
  return `https://wa.me/${STORE_PHONE_WA}?text=${encodeURIComponent(text)}`;
}

export function readOrderHistory(): SavedOrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedOrderRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrderHistory(record: SavedOrderRecord): SavedOrderRecord[] {
  const next = [record, ...readOrderHistory()].slice(0, 5);
  try {
    window.localStorage.setItem(ORDERS_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

export function removeOrderHistory(orderCode: string): SavedOrderRecord[] {
  const next = readOrderHistory().filter(
    (record) => record.orderCode !== orderCode,
  );
  try {
    window.localStorage.setItem(ORDERS_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}
