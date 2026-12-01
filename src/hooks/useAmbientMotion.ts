import { useEffect } from "react";

/**
 * Page-wide ambient motion, attached once:
 *  - scroll progress → --progress on <html> (0–1), drawn under the header
 *  - pointer spotlight → --mx / --my on the nearest [data-spot] element
 *
 * Both are skipped for reduced motion; the spotlight only runs for fine
 * pointers (no effect on touch devices). All updates are rAF-batched.
 */
export function useAmbientMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--progress", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const fine = window.matchMedia("(pointer: fine)").matches;
    let spotFrame = 0;
    const onMove = (e: PointerEvent) => {
      if (spotFrame) return;
      const target = e.target as Element | null;
      spotFrame = requestAnimationFrame(() => {
        spotFrame = 0;
        const el = target?.closest<HTMLElement>("[data-spot]");
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    if (fine && !reduce) document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(spotFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);
}
