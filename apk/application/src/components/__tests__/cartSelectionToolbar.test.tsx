import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OnlineOrderSection } from "../OnlineOrderSection";

describe("Cart selection toolbar", () => {
  it("appears for a selection and opens a product comparison", () => {
    render(
      <OnlineOrderSection
        addons={[]}
        cart={[
          { productId: "alurstok", tier: "standar" },
          { productId: "alurkost", tier: "hemat" },
        ]}
        wishlist={[]}
        onAddOrUpdateItem={vi.fn()}
        onRemoveItem={vi.fn()}
        onSaveToWishlist={vi.fn()}
        onRemoveFromWishlist={vi.fn()}
        onSelectBundleAll={vi.fn()}
        onToggleAddon={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: /Pilih AlurStok/i }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Pilih AlurKost/i }));

    expect(
      screen.getByRole("toolbar", { name: /aksi untuk item terpilih/i }),
    ).toBeTruthy();
    expect(screen.getByLabelText("2 item terpilih")).toBeTruthy();
    expect(
      screen
        .getByRole("checkbox", { name: /Pilih AlurStok/i })
        .closest(".swipe-action-row")
        ?.classList.contains("is-selected"),
    ).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: /Bandingkan pilihan/i }),
    );

    expect(
      screen.getByRole("dialog", { name: /Perbandingan pilihan/i }),
    ).toBeTruthy();
    const comparison = screen.getByRole("dialog", {
      name: /Perbandingan pilihan/i,
    });
    expect(within(comparison).getByText("AlurStok")).toBeTruthy();
    expect(within(comparison).getByText("AlurKost")).toBeTruthy();
  });
});
