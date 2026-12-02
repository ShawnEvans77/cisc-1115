import { useEffect, useRef, useState } from "react";

export type Reveal = {
  // place among the elements that came into view together, in page order
  step: number;
  // already in view while the page was loading, so it should wait for the page's opening animation
  withEntrance: boolean;
};

// Elements that come into view this soon after mounting count as part of the page load.
const ENTRANCE_WINDOW_MS = 400;

// Tracks which of `count` elements have scrolled into view. Each element is revealed once
// and stays revealed. Pass register(i) as the ref of element i.
export function useScrollReveal(count: number) {
  const elements = useRef<(Element | null)[]>([]);
  const [reveals, setReveals] = useState<(Reveal | null)[]>(() =>
    Array.from({ length: count }, () =>
      // without IntersectionObserver, show everything at once
      typeof IntersectionObserver === "undefined" ? { step: 0, withEntrance: false } : null,
    ),
  );

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const mountedAt = performance.now();

    const observer = new IntersectionObserver(entries => {
      const entering = entries
        .filter(entry => entry.isIntersecting)
        .map(entry => elements.current.indexOf(entry.target))
        .filter(index => index >= 0)
        .sort((a, b) => a - b);
      if (entering.length === 0) return;

      for (const index of entering) {
        const element = elements.current[index];
        if (element) observer.unobserve(element);
      }

      const withEntrance = performance.now() - mountedAt < ENTRANCE_WINDOW_MS;
      setReveals(previous => previous.map((reveal, index) => {
        const step = entering.indexOf(index);
        return reveal ?? (step >= 0 ? { step, withEntrance } : null);
      }));
    }, { rootMargin: "0px 0px -12% 0px" });

    for (const element of elements.current) {
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const register = (index: number) => (element: Element | null) => {
    elements.current[index] = element;
  };

  return { reveals, register };
}
