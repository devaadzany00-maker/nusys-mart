import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OnlineOrderSection } from "../OnlineOrderSection";
import { saveOrderHistory } from "../../lib/orderEngine";

const baseProps = {
  addons: [],
  cart: [{ productId: "alurstok" as const, tier: "standar" as const }],
  wishlist: [],
  onAddOrUpdateItem: vi.fn(),
  onRemoveItem: vi.fn(),
  onSaveToWishlist: vi.fn(),
  onRemoveFromWishlist: vi.fn(),
  onSelectBundleAll: vi.fn(),
  onToggleAddon: vi.fn(),
};

describe("Cart and order history swipe actions", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  it("moves a cart item into the wishlist or removes it from the keyboard menu", () => {
    render(<OnlineOrderSection {...baseProps} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /Tampilkan tindakan untuk AlurStok/i,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Simpan ke wishlist" }));

    expect(baseProps.onSaveToWishlist).toHaveBeenCalledWith("alurstok");
    expect(baseProps.onRemoveItem).toHaveBeenCalledWith("alurstok");
  });

  it("reveals draft actions and removes a selected local order", () => {
    vi.useFakeTimers();
    saveOrderHistory({
      orderCode: "ORD-20261215-1234",
      createdAt: "2026-12-15T00:00:00.000Z",
      customerName: "Hendra Wijaya",
      businessName: "Toko Hendra",
      itemSummary: "AlurStok (standar)",
      grandTotal: 99000,
      waUrl: "https://wa.me/62881012369234?text=Pesanan",
    });
    render(<OnlineOrderSection {...baseProps} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: /Tampilkan tindakan untuk draf ORD-20261215-1234/i,
      }),
    );
    expect(
      screen.getByRole("link", {
        name: /Buka draf ORD-20261215-1234 di WhatsApp/i,
      }),
    ).toBeTruthy();
    const holdButton = screen.getByRole("button", {
      name: /Tahan untuk hapus draf ORD-20261215-1234/i,
    });
    fireEvent.pointerDown(holdButton, { pointerId: 1 });
    act(() => vi.advanceTimersByTime(900));
    act(() => vi.advanceTimersByTime(180));

    expect(window.localStorage.getItem("alursuite_order_history_v1")).toBe(
      "[]",
    );
    expect(screen.queryByText("ORD-20261215-1234")).toBeNull();
    vi.useRealTimers();
  });
});
