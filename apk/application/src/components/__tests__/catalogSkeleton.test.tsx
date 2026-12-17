import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CatalogSection } from "../CatalogSection";
import { InteractiveShowroomSection } from "../InteractiveShowroomSection";

describe("Catalog skeleton transitions", () => {
  it("keeps matching product placeholders visible for at least 300ms", async () => {
    vi.useFakeTimers();
    render(
      <CatalogSection
        cart={[]}
        onAddToCart={vi.fn()}
        onInspectProduct={vi.fn()}
        onSelectBundleAll={vi.fn()}
      />,
    );

    fireEvent.click(
      screen.getByRole("tab", { name: /Ritel, Gudang & Apotek/i }),
    );

    expect(screen.getAllByRole("article")).toHaveLength(7);
    expect(
      document.querySelector(".catalog-product-grid")?.className,
    ).toContain("is-exiting");
    await act(async () => vi.advanceTimersByTimeAsync(140));
    expect(screen.getAllByTestId("product-skeleton")).toHaveLength(3);
    await act(async () => vi.advanceTimersByTimeAsync(299));
    expect(screen.getAllByTestId("product-skeleton")).toHaveLength(3);
    await act(async () => vi.advanceTimersByTimeAsync(1));
    expect(screen.getAllByTestId("product-skeleton")).toHaveLength(3);
    await act(async () => vi.advanceTimersByTimeAsync(159));
    expect(screen.getAllByTestId("product-skeleton")).toHaveLength(3);
    await act(async () => vi.advanceTimersByTimeAsync(1));
    expect(screen.queryAllByTestId("product-skeleton")).toHaveLength(0);
    vi.useRealTimers();
  });

  it("uses the same minimum reveal window when a product detail changes", async () => {
    vi.useFakeTimers();
    const onSelectProduct = vi.fn();
    render(
      <InteractiveShowroomSection
        activeProductId="alurscm"
        onAddToCart={vi.fn()}
        onSelectProduct={onSelectProduct}
      />,
    );

    fireEvent.click(screen.getByRole("tab", { name: /AlurHR/ }));

    expect(onSelectProduct).toHaveBeenCalledWith("alurhr");
    expect(screen.getByTestId("product-skeleton")).toBeTruthy();
    await act(async () => vi.advanceTimersByTimeAsync(299));
    expect(screen.getByTestId("product-skeleton")).toBeTruthy();
    await act(async () => vi.advanceTimersByTimeAsync(300));
    expect(screen.queryByTestId("product-skeleton")).toBeNull();
    vi.useRealTimers();
  });
});
