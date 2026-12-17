import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OnlineOrderSection } from "../OnlineOrderSection";

describe("Cart and wishlist empty states", () => {
  afterEach(() => vi.useRealTimers());

  it("reveals the cart empty state after its item list exits", async () => {
    vi.useFakeTimers();
    const view = render(
      <OnlineOrderSection
        addons={[]}
        cart={[]}
        wishlist={[]}
        onAddOrUpdateItem={vi.fn()}
        onRemoveItem={vi.fn()}
        onSaveToWishlist={vi.fn()}
        onRemoveFromWishlist={vi.fn()}
        onSelectBundleAll={vi.fn()}
        onToggleAddon={vi.fn()}
      />,
    );

    await act(async () => vi.advanceTimersByTimeAsync(180));
    expect(screen.getByText(/Keranjang masih kosong/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /AlurSCM/i })).toBeTruthy();
    view.unmount();
  });

  it("transitions a saved wishlist item into its empty state after removal", async () => {
    vi.useFakeTimers();
    const onRemoveFromWishlist = vi.fn();
    const props = {
      addons: [],
      cart: [],
      wishlist: ["alurkost" as const],
      onAddOrUpdateItem: vi.fn(),
      onRemoveItem: vi.fn(),
      onSaveToWishlist: vi.fn(),
      onRemoveFromWishlist,
      onSelectBundleAll: vi.fn(),
      onToggleAddon: vi.fn(),
    };
    const view = render(<OnlineOrderSection {...props} />);

    await act(async () => vi.advanceTimersByTimeAsync(180));
    fireEvent.click(
      screen.getByRole("button", { name: /Hapus AlurKost dari wishlist/i }),
    );
    expect(onRemoveFromWishlist).toHaveBeenCalledWith("alurkost");
    view.rerender(<OnlineOrderSection {...props} wishlist={[]} />);

    expect(screen.queryByText("Wishlist masih kosong.")).toBeNull();
    await act(async () => vi.advanceTimersByTimeAsync(180));
    expect(screen.getByText("Wishlist masih kosong.")).toBeTruthy();
    expect(document.querySelector(".wishlist-item")).toBeNull();
  });
});
