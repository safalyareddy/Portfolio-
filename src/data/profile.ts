/**
 * Profile content: experience, skills, leadership, certifications, education.
 *
 * Sources (checked 2026-12-01): the owner's résumé (chennuru_safalya_resume.docx),
 * the HashMetrik codebase, and the owner's own statements. `pending` notes
 * render only in `npm run dev` — never in production.
 */

export type Experience = {
  org: string;
  orgNote?: string;
  role: string;
  period: string | null;
  type: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Public link for the role (company or client website). */
  link?: { label: string; href: string };
  pending?: string[];
};

export const intro =
  "I build AI systems and full-stack products end to end — from training and evaluating models to the APIs, interfaces and infrastructure around them — and I take ownership of what I ship.";

export const education = {
  school: "VIT Vellore",
  degree: "Integrated M.Tech, Software Engineering",
  period: "2023 – 2028",
  detail: "CGPA 8.47 / 10",
};

export const experience: Experience[] = [
  {
    org: "HashMetrik",
    role: "Co-founder & Technical Lead",
    link: { label: "Company website", href: "https://hashmetrik.com" },
    period: null,
    type: "Co-founded",
    summary:
      "Co-founded a digital marketing agency and lead its technical direction — architecture, product development and the platform the business runs on.",
    points: [
      "Built the company platform in React, TypeScript and TanStack Start, including a four-step consultation booking flow for prospective clients.",
      "Designed the lead pipeline: one Zod-validated server function stores every enquiry in Firestore through the Firebase Admin SDK and sends an email notification, with deny-by-default security rules.",
      "Served 13 customers as co-founder, working on the business side of the agency as well as its technology.",
    ],
    stack: ["React", "TypeScript", "TanStack Start", "Firebase", "Firestore"],
    pending: [
      "Add start date (and end date if applicable).",
      "Confirm the 13-customer figure is current.",
      "hashmetrik.com (linked, per owner) is a WordPress/Elementor site with no /book flow — the TanStack Start platform described above is not what it serves. Consider whether the bullets or the link should change.",
    ],
  },
  {
    org: "CentrePitch",
    orgNote: "VIT Technology Business Incubator",
    role: "App Developer — Frontend & Backend",
    period: "Dec 2025 – Feb 2026",
    type: "Startup",
    summary: "Worked across the Flutter frontend and the backend of the startup’s mobile app MVP.",
    points: [
      "Built the onboarding flow (5+ screens) in Flutter and Dart, backed by a reusable Figma component library of 30+ components used across 20+ screens.",
      "Contributed to backend development for the MVP.",
      "Prototyped interactive flows for user-testing sessions with stakeholders.",
    ],
    stack: ["Flutter", "Dart", "Figma"],
    pending: [
      "Backend: name the technologies, APIs or databases you worked on. Until then this stays generic.",
      "Title: your brief says “Backend Developer / App Developer”; your résumé says “Frontend Designer and Developer”. Confirm the official title.",
      "Counts (5+, 30+, 20+) are from your résumé — confirm they are current.",
    ],
  },
  {
    org: "Vastex Cleaning Services",
    orgNote: "Melbourne",
    role: "Freelance Developer",
    period: null,
    type: "Freelance",
    summary:
      "Built the website for Vastex Cleaning Services, a Melbourne brick-cleaning business that serves builders and developers, as an independent freelance engagement.",
    points: [],
    stack: ["Next.js"],
    link: { label: "vastexservices.com", href: "https://www.vastexservices.com" },
    pending: [
      "Add dates and 2–3 bullets on what you built (pages, quote flow, SEO, deployment) — only what is true. Stack shows Next.js because the live site is built with it.",
    ],
  },
];

/** Compact skill categories. Each tool appears once, in the category where it is used. */
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "Dart", "SQL"] },
  {
    group: "AI / ML",
    items: ["PyTorch", "segmentation-models-pytorch", "Hugging Face", "scikit-learn", "NumPy", "Pandas", "RAG", "ChromaDB", "Sentence Transformers"],
  },
  { group: "Frontend", items: ["React", "TanStack Start", "Vite", "Tailwind CSS", "Flutter"] },
  { group: "Backend", items: ["FastAPI", "Spring Boot", "Node.js", "Express", "REST APIs", "Firebase / Firestore"] },
  { group: "Data & infrastructure", items: ["PostgreSQL", "MongoDB", "Kafka", "Docker", "Git", "GitHub Actions", "Render", "Vercel"] },
];

export type Leadership = { org: string; role: string; period: string; note: string };
export const leadership: Leadership[] = [
  {
    org: "TAM — The AI/ML Club, VIT Vellore",
    role: "Technical Team Member",
    period: "Jan 2025 – Dec 2025",
    note: "Helped organise technical machine-learning workshops for 70+ members.",
  },
  {
    org: "Riviera ’26, VIT Vellore",
    role: "Stalls Coordinator",
    period: "2026",
    note: "Coordinated 21 volunteers across 40+ stalls and managed ₹75 lakh of inventory.",
  },
  {
    org: "CSED Club × IIC, VIT Vellore",
    role: "Web & App UI/UX Design Lead",
    period: "May – Jul 2024",
    note: "Led a four-member design team building the club website for three campus events.",
  },
];

export type Certification = { issuer: string; name: string; pending?: string[] };
export const certifications: Certification[] = [
  {
    issuer: "Cisco",
    name: "Introduction to AI",
    pending: [
      "Your résumé lists this Cisco certificate as “Apply AI: Analyse Customer Reviews”. Confirm the exact title (and add a credential link if you have one).",
    ],
  },
];
