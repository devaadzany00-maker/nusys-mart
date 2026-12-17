import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SwipeActionRow } from "../SwipeActionRow";

describe("Swipe action row", () => {
  it("reveals actions using its keyboard-accessible menu button", () => {
    const onRemove = vi.fn();
    render(
      <SwipeActionRow
        actionCount={1}
        actions={(close) => (
          <button
            type="button"
            onClick={() => {
              onRemove();
              close();
            }}
          >
            Hapus
          </button>
        )}
        label="AlurStok"
      >
        <span>AlurStok</span>
      </SwipeActionRow>,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /Tampilkan tindakan untuk AlurStok/i,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Hapus" }));

    expect(onRemove).toHaveBeenCalledOnce();
    expect(
      screen
        .getByRole("button", { name: /Tampilkan tindakan untuk AlurStok/i })
        .getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("opens from a horizontal swipe without cancelling vertical scrolling", () => {
    render(
      <SwipeActionRow
        actionCount={1}
        actions={() => <button type="button">Simpan</button>}
        label="AlurHR"
      >
        <span>AlurHR</span>
      </SwipeActionRow>,
    );

    const row = screen.getByTestId("swipe-action-row");
    fireEvent.touchStart(row, { touches: [{ clientX: 240, clientY: 20 }] });
    fireEvent.touchEnd(row, {
      changedTouches: [{ clientX: 150, clientY: 22 }],
    });

    expect(screen.getByRole("button", { name: "Simpan" })).toBeTruthy();
  });
});
