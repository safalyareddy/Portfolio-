import type { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

export function Reveal({ children, as: Tag = "div", className = "" }: { children: ReactNode; as?: "div" | "li"; className?: string }) {
  const ref = useReveal<HTMLDivElement & HTMLLIElement>();
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()}>
      {children}
    </Tag>
  );
}
