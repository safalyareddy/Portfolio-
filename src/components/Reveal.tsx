import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

type Tag = "div" | "li" | "section" | "header" | "article" | "ol" | "ul" | "h2" | "h3" | "p" | "figure" | "dl";

/**
 * Scroll-triggered entrance. Modes (all driven by CSS, see global.css):
 *  - "rise"    fade + rise (default)
 *  - "type"    line-by-line typographic reveal of child `.ln > span`s
 *  - "clip"    image unclips upward and settles from a slight zoom
 *  - "observe" only sets data-shown (children animate themselves)
 * `i` staggers siblings. Without JS everything is visible.
 */
export function Reveal({
  children,
  as: El = "div",
  className,
  i = 0,
  mode = "rise",
  style,
  ...rest
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
  i?: number;
  mode?: "rise" | "type" | "clip" | "observe";
  style?: CSSProperties;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  role?: string;
  id?: string;
}) {
  const ref = useReveal<HTMLElement>();
  const attr =
    mode === "rise" ? { "data-reveal": "" } : mode === "type" ? { "data-type": "" } : mode === "clip" ? { "data-clip": "" } : {};
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <El ref={ref as any} className={className} style={{ "--i": i, ...style } as CSSProperties} {...attr} {...rest}>
      {mode === "clip" ? <span className="clip-inner">{children}</span> : children}
    </El>
  );
}

/** One masked line for typographic reveals. */
export function Line({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <span className={`ln ${className ?? ""}`.trim()}>
      <span style={{ "--i": i } as CSSProperties}>{children}</span>
    </span>
  );
}
