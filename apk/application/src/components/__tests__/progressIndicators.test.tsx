import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CheckoutProgress, PageProgressBar } from "../ProgressIndicators";

describe("Progress indicators", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("updates page progress after scrolling and exposes its current value", async () => {
    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      value: 2000,
    });
    Object.defineProperty(document.documentElement, "clientHeight", {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 0,
      writable: true,
    });

    render(<PageProgressBar />);
    Object.defineProperty(window, "scrollY", {
      configurable: true,
      value: 500,
    });
    fireEvent.scroll(window);

    await waitFor(() =>
      expect(
        screen.getByRole("progressbar").getAttribute("aria-valuenow"),
      ).toBe("50"),
    );
  });

  it("exposes checkout step and animated completion percentage", () => {
    render(<CheckoutProgress activeStep={1} progress={67} />);

    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe(
      "67",
    );
    expect(screen.getByText("Data pemesan").getAttribute("aria-current")).toBe(
      "step",
    );
    expect(screen.getByText("67%")).toBeTruthy();
  });
});
