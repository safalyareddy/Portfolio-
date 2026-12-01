/**
 * Site-wide identity, links and SEO defaults.
 *
 * Anything set to `null` is unconfirmed and is either hidden or shown as a
 * non-clickable "coming soon" state. See docs/PORTFOLIO_STRATEGY.md §13.
 */
export const site = {
  name: "Safalya Chennuru",
  shortName: "Safalya",
  url: "https://safalya.pages.dev",
  location: "Vellore, India",
  email: "safalyaworkspace@gmail.com",
  github: "https://github.com/safalyareddy",
  huggingface: "https://huggingface.co/safalya06",

  /** From the hyperlink in the owner's résumé (tracking parameters removed). */
  linkedin: "https://www.linkedin.com/in/safalya-c-08ba06279/" as string | null,

  /**
   * Résumé. Drop the PDF at `public/resume.pdf` — nothing else to change.
   * The site checks at runtime that this path really serves a PDF; until it
   * does, every Résumé button falls back to a "request by email" link.
   */
  resumePath: "/resume.pdf",
  resumeFileName: "Safalya-Chennuru-Resume.pdf",

  /**
   * LeetCode. Set `username` to show your profile link. Fill `stats` with your
   * real numbers (copy them from your LeetCode profile) — they are never
   * fetched or estimated. Leave a field null to show it as "—".
   */
  leetcode: {
    username: "safalya_06" as string | null,
    stats: null as null | {
      solved: number;
      easy: number;
      medium: number;
      hard: number;
      /** Optional: date you copied the numbers, e.g. "2026-12-01". */
      asOf?: string;
    },
  },

  /** From the hyperlink in the owner's résumé. */
  codechef: "safalyareddy60" as string | null,

  seo: {
    title: "Safalya Chennuru — Software Engineer, Full-Stack & AI/ML",
    description:
      "Software engineering student at VIT Vellore building AI systems and full-stack products: satellite water segmentation in PyTorch, a self-healing distributed object store, and a retrieval-augmented PDF assistant. Co-founder and technical lead at HashMetrik.",
  },
} as const;

/** Primary navigation (in page order). Résumé is rendered separately. */
export const nav = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Leadership", id: "leadership" },
  { label: "Contact", id: "contact" },
] as const;

export const leetcodeUrl = (username: string) => `https://leetcode.com/u/${encodeURIComponent(username)}/`;
export const codechefUrl = (username: string) => `https://www.codechef.com/users/${encodeURIComponent(username)}`;
