import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OnlineOrderSection } from "../OnlineOrderSection";

describe("Checkout input feedback", () => {
  it("marks a touched invalid field and confirms it when corrected", () => {
    render(
      <OnlineOrderSection
        addons={[]}
        cart={[{ productId: "alurstok", tier: "standar" }]}
        wishlist={[]}
        onAddOrUpdateItem={vi.fn()}
        onRemoveItem={vi.fn()}
        onSaveToWishlist={vi.fn()}
        onRemoveFromWishlist={vi.fn()}
        onSelectBundleAll={vi.fn()}
        onToggleAddon={vi.fn()}
      />,
    );

    const email = screen.getByLabelText(/Email Kirim File ZIP/i);
    fireEvent.change(email, { target: { value: "bukan-email" } });
    fireEvent.blur(email);
    expect(email.getAttribute("aria-invalid")).toBe("true");

    fireEvent.change(email, { target: { value: "owner@example.id" } });
    fireEvent.blur(email);
    expect(email.getAttribute("aria-invalid")).toBe("false");
    expect(screen.getByTestId("valid-customerEmail")).toBeTruthy();
  });

  it("animates checkout errors when the order is submitted incomplete", () => {
    render(
      <OnlineOrderSection
        addons={[]}
        cart={[{ productId: "alurstok", tier: "standar" }]}
        wishlist={[]}
        onAddOrUpdateItem={vi.fn()}
        onRemoveItem={vi.fn()}
        onSaveToWishlist={vi.fn()}
        onRemoveFromWishlist={vi.fn()}
        onSelectBundleAll={vi.fn()}
        onToggleAddon={vi.fn()}
      />,
    );

    fireEvent.submit(document.querySelector("form")!);

    expect(screen.getByRole("alert").className).toContain(
      "input-feedback-error",
    );
  });
});