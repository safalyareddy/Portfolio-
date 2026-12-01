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

  /** TODO(owner): full LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-handle". */
  linkedin: null as string | null,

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
    username: null as string | null,
    stats: null as null | {
      solved: number;
      easy: number;
      medium: number;
      hard: number;
      /** Optional: date you copied the numbers, e.g. "2026-12-01". */
      asOf?: string;
    },
  },

  seo: {
    title: "Safalya Chennuru — Software Engineer, Full-Stack & AI/ML",
    description:
      "Software engineer and product builder at VIT Vellore. Satellite image segmentation with PyTorch, retrieval-augmented document Q&A with FastAPI and ChromaDB, and co-founder of the digital marketing agency HashMetrik.",
  },
} as const;

/** Primary navigation. Résumé is rendered separately as the lead button. */
export const nav = [
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
] as const;

export const leetcodeUrl = (username: string) => `https://leetcode.com/u/${encodeURIComponent(username)}/`;
