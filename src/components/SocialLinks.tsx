import type { ReactNode } from "react";
import { site } from "../data/site";
import { ArrowUpRight, Cube, GitHub, LinkedIn } from "./Icons";

type Social = { label: string; href: string | null; handle: string; icon: ReactNode };

/**
 * Profile links. An entry whose `href` is null renders as a non-clickable
 * "coming soon" row — never a dead or invented link. To enable LinkedIn,
 * set `site.linkedin` in src/data/site.ts.
 */
export const socials: Social[] = [
  { label: "GitHub", href: site.github, handle: "safalyareddy", icon: <GitHub /> },
  {
    label: "LinkedIn",
    href: site.linkedin,
    handle: site.linkedin ? site.linkedin.replace(/^https?:\/\/(www\.)?/, "") : "Coming soon",
    icon: <LinkedIn />,
  },
  { label: "Hugging Face", href: site.huggingface, handle: "safalya06", icon: <Cube /> },
];

export function SocialLinks() {
  return (
    <ul className="socials">
      {socials.map((s) =>
        s.href ? (
          <li key={s.label}>
            <a className="social" href={s.href} target="_blank" rel="noreferrer">
              <span className="icon">{s.icon}</span>
              <span className="label">{s.label}</span>
              <span className="handle">{s.handle}</span>
              <ArrowUpRight className="go" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ) : (
          <li key={s.label}>
            <span className="social" aria-disabled="true">
              <span className="icon">{s.icon}</span>
              <span className="label">{s.label}</span>
              <span className="handle">{s.handle}</span>
            </span>
          </li>
        ),
      )}
    </ul>
  );
}
