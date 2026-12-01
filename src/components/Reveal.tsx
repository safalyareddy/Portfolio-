import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

type Tag = "div" | "li" | "section" | "header" | "article" | "ol" | "ul";

/**
 * Scroll-triggered entrance (fade + rise). `i` staggers siblings by
 * --stagger each. Content stays visible without JS (see `.js` in CSS).
 */
export function Reveal({
  children,
  as: El = "div",
  className,
  i = 0,
  marker = true,
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
  i?: number;
  /** false: observe for data-shown but do not apply the fade itself. */
  marker?: boolean;
}) {
  const ref = useReveal<HTMLElement>();
  const style = { "--i": i } as CSSProperties;
  const props = { className, style, ...(marker ? { "data-reveal": "" } : {}) };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <El ref={ref as any} {...props}>{children}</El>;
}
