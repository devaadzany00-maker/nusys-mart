import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HoldToConfirmButton } from "../HoldToConfirmButton";

describe("Hold to confirm", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("confirms only after 900ms and supports Space key hold", async () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(
      <HoldToConfirmButton label="hapus produk" onConfirm={onConfirm}>
        Hapus
      </HoldToConfirmButton>,
    );
    const button = screen.getByRole("button", {
      name: /Tahan untuk hapus produk/i,
    });

    fireEvent.keyDown(button, { key: " " });
    await act(async () => vi.advanceTimersByTimeAsync(899));
    expect(onConfirm).not.toHaveBeenCalled();
    await act(async () => vi.advanceTimersByTimeAsync(1));
    expect(button.getAttribute("aria-pressed")).toBe("true");
    await act(async () => vi.advanceTimersByTimeAsync(180));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(screen.getByText("Konfirmasi selesai.")).toBeTruthy();
  });

  it("cancels a pointer hold released before the threshold", async () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(
      <HoldToConfirmButton label="hapus draft" onConfirm={onConfirm}>
        Hapus
      </HoldToConfirmButton>,
    );
    const button = screen.getByRole("button", {
      name: /Tahan untuk hapus draft/i,
    });

    fireEvent.pointerDown(button, { pointerId: 1 });
    await act(async () => vi.advanceTimersByTimeAsync(400));
    fireEvent.pointerUp(button, { pointerId: 1 });
    await act(async () => vi.advanceTimersByTimeAsync(700));

    expect(onConfirm).not.toHaveBeenCalled();
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });
});
