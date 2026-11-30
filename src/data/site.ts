/**
 * Site-wide identity, links and SEO defaults.
 *
 * Anything set to `null` is unconfirmed and is hidden from the rendered site.
 * See docs/PORTFOLIO_STRATEGY.md → "Information to confirm before publishing".
 */
export const site = {
  name: "Safalya Chennuru",
  shortName: "Safalya",
  role: "Software Engineer · Full-Stack · AI/ML",
  headline: "I build software products end to end — from ML models to the interfaces people use.",
  url: "https://safalya.pages.dev",
  location: "Vellore, India",
  email: "safalyaworkspace@gmail.com",
  github: "https://github.com/safalyareddy",
  huggingface: "https://huggingface.co/safalya06",
  /** TODO(confirm): full LinkedIn profile URL. Hidden while null. */
  linkedin: null as string | null,
  /**
   * TODO(confirm): drop an up-to-date PDF at public/resume.pdf and set this to
   * "/resume.pdf". While null, the résumé button becomes a "request by email" link.
   */
  resume: null as string | null,
  seo: {
    title: "Safalya Chennuru — Software Engineer, Full-Stack & AI/ML",
    description:
      "Software engineer and product builder at VIT Vellore. Satellite image segmentation with PyTorch, retrieval-augmented document Q&A with FastAPI and ChromaDB, and co-founder of the digital marketing agency HashMetrik.",
  },
} as const;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
