import { useEffect } from "react";
import { site } from "../data/site";

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (el) el.setAttribute(attr, value);
}

/** Updates title, description, canonical and Open Graph tags per route. */
export function useMeta({ title, description, path }: { title?: string; description?: string; path: string }) {
  useEffect(() => {
    const t = title ? `${title} — ${site.name}` : site.seo.title;
    const d = description ?? site.seo.description;
    const url = `${site.url}${path}`;
    document.title = t;
    setMeta('meta[name="description"]', "content", d);
    setMeta('meta[property="og:title"]', "content", t);
    setMeta('meta[name="twitter:title"]', "content", t);
    setMeta('meta[property="og:description"]', "content", d);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [title, description, path]);
}
