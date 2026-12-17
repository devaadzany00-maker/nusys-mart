import { afterEach, describe, expect, it, vi } from "vitest";
import { emitParticleBurst } from "../particleFeedback";

describe("Particle feedback", () => {
  afterEach(() => {
    document
      .querySelectorAll(".particle-burst")
      .forEach((node) => node.remove());
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("creates no more than 20 particles and removes them after animation", () => {
    const animations: Array<{ onfinish: (() => void) | null }> = [];
    Object.defineProperty(HTMLElement.prototype, "animate", {
      configurable: true,
      value: vi.fn(() => {
        const animation = { onfinish: null as (() => void) | null };
        animations.push(animation);
        return animation;
      }),
    });

    const count = emitParticleBurst({ x: 80, y: 120 });

    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThanOrEqual(20);
    expect(document.querySelectorAll(".particle-burst")).toHaveLength(count);
    animations.forEach((animation) => animation.onfinish?.());
    expect(document.querySelectorAll(".particle-burst")).toHaveLength(0);
  });

  it("skips particles when reduced motion is enabled", () => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: vi.fn(() => ({ matches: true })),
    });

    expect(emitParticleBurst({ x: 20, y: 20 })).toBe(0);
    expect(document.querySelectorAll(".particle-burst")).toHaveLength(0);
  });
});
