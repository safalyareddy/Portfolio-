import { useEffect, useRef } from "react";

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          (e.target as HTMLElement).dataset.shown = "true";
          observer?.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
  );
  return observer;
}

/**
 * Marks an element `data-shown="true"` the first time it scrolls into view.
 * One shared observer for the whole page keeps this cheap.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    if (!io) {
      el.dataset.shown = "true";
      return;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return ref;
}
