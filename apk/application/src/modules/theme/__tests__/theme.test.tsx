import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  THEME_STORAGE_KEY,
  THEME_TRANSITION_VARIANT,
  ThemeProvider,
  useTheme,
} from "../ThemeProvider";

function Probe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="mode">{theme}</span>
      <button
        type="button"
        onClick={(event) => toggleTheme({ x: event.clientX, y: event.clientY })}
      >
        Switch
      </button>
    </div>
  );
}

describe("ThemeProvider Dual Mode AlurSuite", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "#F8F8F5");
  });

  it("memulai dengan mode terang (#F8F8F5) lalu beralih ke gelap (#131D19) dan kembali", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("mode").textContent).toBe("light");
    expect(
      document
        .querySelector('meta[name="theme-color"]')
        ?.getAttribute("content"),
    ).toBe("#F8F8F5");

    fireEvent.click(screen.getByText("Switch"));
    expect(screen.getByTestId("mode").textContent).toBe("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(
      document
        .querySelector('meta[name="theme-color"]')
        ?.getAttribute("content"),
    ).toBe("#131D19");

    fireEvent.click(screen.getByText("Switch"));
    expect(screen.getByTestId("mode").textContent).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("mengungkap tema berikutnya dari titik klik dengan variant circle", async () => {
    const animate = vi.fn();
    Object.defineProperty(document.documentElement, "animate", {
      configurable: true,
      value: animate,
    });
    const startViewTransition = vi.fn((update: () => void) => {
      update();
      return { ready: Promise.resolve(), finished: Promise.resolve() };
    });
    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: startViewTransition,
    });
    vi.stubGlobal("matchMedia", () => ({ matches: false }));

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByText("Switch"), { clientX: 120, clientY: 80 });

    expect(THEME_TRANSITION_VARIANT).toBe("circle");
    expect(startViewTransition).toHaveBeenCalledOnce();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    await waitFor(() => expect(animate).toHaveBeenCalledOnce());
    expect(animate.mock.calls[0][0][0].clipPath).toContain(
      "circle(0px at 120px 80px)",
    );
  });

  it("memakai fallback transisi warna tanpa View Transitions API", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByText("Switch"));

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(
      document.documentElement.classList.contains("theme-transitioning"),
    ).toBe(true);
  });

  it("menghindari reveal View Transitions ketika reduced motion aktif", () => {
    const startViewTransition = vi.fn();
    Object.defineProperty(document, "startViewTransition", {
      configurable: true,
      value: startViewTransition,
    });
    vi.stubGlobal("matchMedia", () => ({ matches: true }));

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByText("Switch"));

    expect(startViewTransition).not.toHaveBeenCalled();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
