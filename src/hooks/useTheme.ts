import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { readStorage, writeStorage } from "../utils/storage";

type Theme = "light" | "dark";

// A point in the window, in CSS pixels from its top left corner.
export type ThemeOrigin = { x: number; y: number };

// Both values are duplicated in the inline script in index.html, which sets the
// theme before React mounts. Keep the two in sync.
const STORAGE_KEY = "maple-theme";
const THEME_COLORS: Record<Theme, string> = {
  light: "#FAF7F2",
  dark:  "#16161E",
};

const THEME_TRANSITION_MS = 300;
const THEME_REVEAL_MS = 650;
// --ease-out-expo in tokens.css
const THEME_REVEAL_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

function getStoredTheme(): Theme | null {
  const stored = readStorage(STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : null;
}

function getInitialTheme(): Theme {
  const stored = getStoredTheme();
  if (stored) return stored;

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: Theme, { animate }: { animate: boolean }) {
  // base.css only transitions colors while this class is present. Skip it when the
  // theme is already on the page, as after a reveal, so nothing fades a second time.
  if (animate && document.documentElement.getAttribute("data-theme") !== theme) {
    document.body.classList.add("theme-switching");
    setTimeout(() => document.body.classList.remove("theme-switching"), THEME_TRANSITION_MS);
  }

  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;

  // Mobile browser chrome color + Android nav bar icons
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = THEME_COLORS[theme];
}

function canRevealTheme() {
  return typeof document.startViewTransition === "function"
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Switches to `theme` in a view transition: the new theme spreads out in a circle from
// `origin` over a still picture of the old one, until it covers the window. `commit`
// must update React's state synchronously.
function revealTheme(theme: Theme, { x, y }: ThemeOrigin, commit: () => void) {
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = document.startViewTransition(() => {
    applyTheme(theme, { animate: false });
    commit();
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: THEME_REVEAL_MS, easing: THEME_REVEAL_EASING, pseudoElement: "::view-transition-new(root)" },
      );
    })
    // the browser skipped the transition, and the theme has already switched without it
    .catch(() => {});
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const initial = getInitialTheme();
    applyTheme(initial, { animate: false });
    return initial;
  });

  useEffect(() => {
    applyTheme(theme, { animate: true });
    writeStorage(STORAGE_KEY, theme);
  }, [theme]);

  // Sync with OS-level changes when no stored preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      if (!getStoredTheme()) setTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // With an origin, such as the toggle's center, the new theme spreads out from that point.
  const toggle = (origin?: ThemeOrigin) => {
    const next: Theme = theme === "light" ? "dark" : "light";
    if (origin && canRevealTheme()) {
      revealTheme(next, origin, () => flushSync(() => setTheme(next)));
    } else {
      setTheme(next);
    }
  };

  return { theme, toggle };
}
