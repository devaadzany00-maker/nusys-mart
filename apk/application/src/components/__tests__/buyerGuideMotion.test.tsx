import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BuyerGuideDrawer } from "../BuyerGuideDrawer";

describe("Buyer guide drawer motion", () => {
  it("enters and exits without unmounting before the transform finishes", async () => {
    const onClose = vi.fn();
    const view = render(<BuyerGuideDrawer open onClose={onClose} />);

    const dialog = screen.getByRole("dialog", { name: /Panduan Pembeli/i });
    await waitFor(() => expect(dialog.className).toContain("is-entered"));

    fireEvent.click(screen.getByRole("button", { name: /Tutup panduan/i }));
    expect(onClose).toHaveBeenCalledOnce();
    view.rerender(<BuyerGuideDrawer open={false} onClose={onClose} />);
    expect(
      screen.getByRole("dialog", { name: /Panduan Pembeli/i }),
    ).toBeTruthy();
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), {
      timeout: 500,
    });
  });
});
