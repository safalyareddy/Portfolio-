import { useEffect, useState } from "react";
import { site } from "../data/site";

let cached: Promise<boolean> | null = null;

/**
 * Resolves to true only when `site.resumePath` actually serves a PDF.
 * (SPA hosts — Vite dev, Cloudflare Pages — answer missing files with
 * index.html and a 200, so a status check alone is not enough.)
 */
function checkResume(): Promise<boolean> {
  if (!cached) {
    cached = fetch(site.resumePath, { method: "HEAD", cache: "no-store" })
      .then((r) => r.ok && (r.headers.get("content-type") ?? "").includes("pdf"))
      .catch(() => false);
  }
  return cached;
}

export type Resume =
  | { status: "checking" | "missing"; href: string }
  | { status: "available"; href: string; fileName: string };

const fallbackHref = `mailto:${site.email}?subject=${encodeURIComponent("Résumé request")}`;

export function useResume(): Resume {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    checkResume().then((ok) => alive && setAvailable(ok));
    return () => {
      alive = false;
    };
  }, []);
  if (available) return { status: "available", href: site.resumePath, fileName: site.resumeFileName };
  return { status: available === null ? "checking" : "missing", href: fallbackHref };
}
