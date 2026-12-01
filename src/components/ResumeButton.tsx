import type { PointerEvent } from "react";
import { useResume } from "../hooks/useResume";
import { ArrowUpRight } from "./Icons";

/**
 * Opens the résumé PDF in a new tab when public/resume.pdf exists;
 * otherwise falls back to an email request (never a dead link).
 */
export function ResumeButton({ label = "Résumé", className = "", size }: { label?: string; className?: string; size?: "sm" }) {
  const resume = useResume();
  const cls = `btn magnetic${size ? ` btn-${size}` : ""} ${className}`.trim();
  const magnet = {
    onPointerMove: (e: PointerEvent<HTMLAnchorElement>) => {
      if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = e.currentTarget.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
      e.currentTarget.style.setProperty("--tx", `${dx.toFixed(1)}px`);
      e.currentTarget.style.setProperty("--ty", `${dy.toFixed(1)}px`);
    },
    onPointerLeave: (e: PointerEvent<HTMLAnchorElement>) => {
      e.currentTarget.style.setProperty("--tx", "0px");
      e.currentTarget.style.setProperty("--ty", "0px");
    },
  };
  if (resume.status === "available") {
    return (
      <a className={cls} href={resume.href} target="_blank" rel="noopener" type="application/pdf" {...magnet}>
        {label}
        <ArrowUpRight />
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
    );
  }
  return (
    <a className={cls} {...magnet} href={resume.href} title="Résumé PDF coming soon — this opens an email to request it">
      {label}
      <ArrowUpRight />
      <span className="sr-only"> (request by email)</span>
    </a>
  );
}
