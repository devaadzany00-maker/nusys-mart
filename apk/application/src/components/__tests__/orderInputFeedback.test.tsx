import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OnlineOrderSection } from "../OnlineOrderSection";

describe("Checkout input feedback", () => {
  it("advances order progress as cart and required fields are completed", () => {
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

    const progress = screen.getByRole("progressbar", {
      name: /Tahap pemesanan/i,
    });
    expect(progress.getAttribute("aria-valuenow")).toBe("20");
    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: "Ayu Putri" },
    });
    expect(progress.getAttribute("aria-valuenow")).toBe("35");
    fireEvent.change(screen.getByLabelText(/Nama Usaha/i), {
      target: { value: "Toko Ayu" },
    });
    expect(progress.getAttribute("aria-valuenow")).toBe("50");
    fireEvent.change(screen.getByLabelText(/No. WhatsApp/i), {
      target: { value: "08123456789" },
    });
    expect(progress.getAttribute("aria-valuenow")).toBe("65");
    fireEvent.change(screen.getByLabelText(/Email Kirim File ZIP/i), {
      target: { value: "ayu@example.id" },
    });
    expect(progress.getAttribute("aria-valuenow")).toBe("100");
  });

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
