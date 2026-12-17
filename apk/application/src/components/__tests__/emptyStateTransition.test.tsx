import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TransitionPresence } from "../TransitionPresence";

describe("Empty-state transitions", () => {
  afterEach(() => vi.useRealTimers());

  it("waits for the outgoing list interval before revealing an empty state", async () => {
    vi.useFakeTimers();
    const view = render(
      <>
        <TransitionPresence visible delayMs={180}>
          <div>Daftar item</div>
        </TransitionPresence>
        <TransitionPresence visible={false} enterDelayMs={180}>
          <div>Keranjang kosong</div>
        </TransitionPresence>
      </>,
    );

    expect(screen.getByText("Daftar item")).toBeTruthy();
    expect(screen.queryByText("Keranjang kosong")).toBeNull();
    view.rerender(
      <>
        <TransitionPresence visible={false} delayMs={180}>
          <div>Daftar item</div>
        </TransitionPresence>
        <TransitionPresence visible enterDelayMs={180}>
          <div>Keranjang kosong</div>
        </TransitionPresence>
      </>,
    );

    expect(screen.getByText("Daftar item").parentElement?.className).toContain(
      "is-exiting",
    );
    expect(screen.queryByText("Keranjang kosong")).toBeNull();
    await act(async () => vi.advanceTimersByTimeAsync(180));
    expect(screen.getByText("Keranjang kosong")).toBeTruthy();
    expect(screen.queryByText("Daftar item")).toBeNull();
  });
});
