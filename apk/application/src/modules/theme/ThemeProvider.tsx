import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { MOTION_TOKENS } from "../../lib/motion";

export type ThemeMode = "light" | "dark";
export type ThemeTransitionVariant = "circle" | "diagonal" | "wipe";
export const THEME_STORAGE_KEY = "alursuite_theme";
export const THEME_TRANSITION_VARIANT: ThemeTransitionVariant = "circle";

interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

interface NativeViewTransition {
  ready: Promise<void>;
  finished: Promise<void>;
}

type ViewTransitionDocument = Omit<Document, "startViewTransition"> & {
  startViewTransition?: (update: () => void) => NativeViewTransition;
};

function themeTransitionFrames(
  variant: ThemeTransitionVariant,
  origin: ThemeTransitionOrigin,
): Keyframe[] {
  if (variant === "wipe") {
    return [
      { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
    ];
  }

  if (variant === "diagonal") {
    return [
      { clipPath: "polygon(0 0, 0 0, 0 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 0 100%)" },
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
    ];
  }

  const radius = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y),
  );
  return [
    { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` },
    { clipPath: `circle(${radius}px at ${origin.x}px ${origin.y}px)` },
  ];
}

function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function transitionTheme(
  origin: ThemeTransitionOrigin,
  update: () => void,
): void {
  const root = document.documentElement;
  const viewTransitionDocument = document as unknown as ViewTransitionDocument;
  const startViewTransition = viewTransitionDocument.startViewTransition;

  if (!startViewTransition || prefersReducedMotion()) {
    const reducedMotion = prefersReducedMotion();
    root.classList.add("theme-transitioning");
    void root.offsetWidth;
    update();
    window.setTimeout(
      () => root.classList.remove("theme-transitioning"),
      reducedMotion ? MOTION_TOKENS.fast : MOTION_TOKENS.base,
    );
    return;
  }

  root.classList.add("view-transition-active");
  const transition = startViewTransition.call(viewTransitionDocument, update);
  void transition.ready
    .then(() => {
      root.animate(themeTransitionFrames(THEME_TRANSITION_VARIANT, origin), {
        duration: MOTION_TOKENS.slow,
        easing: MOTION_TOKENS.revealEasing,
        pseudoElement: "::view-transition-new(root)",
      });
    })
    .catch(() => undefined);
  void transition.finished
    .catch(() => undefined)
    .then(() => root.classList.remove("view-transition-active"));
}

export function readStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // ignore storage errors
  }
  return "light";
}

export function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  const isDark = mode === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#131D19" : "#F8F8F5");
  }
}

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode, origin?: ThemeTransitionOrigin) => void;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => readStoredTheme());

  useEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const updateTheme = useCallback(
    (mode: ThemeMode, origin: ThemeTransitionOrigin = { x: 0, y: 0 }) => {
      if (mode === theme) return;
      transitionTheme(origin, () => {
        flushSync(() => {
          setThemeState(mode);
          applyThemeToDocument(mode);
        });
      });
    },
    [theme],
  );
  const setTheme = useCallback(
    (mode: ThemeMode, origin?: ThemeTransitionOrigin) =>
      updateTheme(mode, origin),
    [updateTheme],
  );
  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) =>
      updateTheme(theme === "light" ? "dark" : "light", origin),
    [theme, updateTheme],
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme harus dipakai di dalam ThemeProvider");
  return ctx;
}
