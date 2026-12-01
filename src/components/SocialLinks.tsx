import { site } from "../data/site";
import { ArrowUpRight } from "./Icons";

type Social = { label: string; href: string | null; handle: string };

/**
 * Profile links. An entry whose href is null renders as a non-clickable
 * "coming soon" row — never a dead or invented link.
 * To enable LinkedIn, set `site.linkedin` in src/data/site.ts.
 */
export const socials: Social[] = [
  { label: "GitHub", href: site.github, handle: "github.com/safalyareddy" },
  {
    label: "LinkedIn",
    href: site.linkedin,
    handle: site.linkedin ? site.linkedin.replace(/^https?:\/\/(www\.)?/, "") : "coming soon",
  },
  { label: "Hugging Face", href: site.huggingface, handle: "huggingface.co/safalya06" },
];

export function SocialLinks() {
  return (
    <ul className="links-list">
      {socials.map((s) => (
        <li key={s.label}>
          {s.href ? (
            <a href={s.href} target="_blank" rel="noreferrer">
              <span className="label-t">{s.label}</span>
              <span className="handle">{s.handle}</span>
              <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="off" aria-disabled="true">
              <span className="label-t">{s.label}</span>
              <span className="handle">{s.handle}</span>
              <span />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
