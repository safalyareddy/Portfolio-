import { useState } from "react";
import { site } from "../data/site";

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

/** Email as one unbroken line, plus a copy-to-clipboard button. */
export function EmailRow() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <div className="email-row">
      <a className="email" href={`mailto:${site.email}`}>
        <MailIcon />
        <span>{site.email}</span>
      </a>
      <button type="button" className="copy-btn" onClick={copy} data-copied={copied} aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
