/**
 * About, experience, skills and education.
 * `pending` notes render only in development (`npm run dev`).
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
  link?: { label: string; href: string };
  pending?: string[];
};

export const about = {
  paragraphs: [
    "I’m an Integrated M.Tech Software Engineering student at VIT Vellore who likes owning a problem from the first commit to the deployed product.",
    "Most of my work sits where machine learning meets product engineering. I’ve trained and benchmarked segmentation models on satellite imagery, built a retrieval-augmented document Q&A service with grounded citations, and shipped production web platforms in React and TypeScript.",
    "I also co-founded HashMetrik, a digital marketing agency, where I built the company’s platform and worked directly with its customers. That experience shapes how I build: understand who it’s for, make the tradeoffs explicit, and measure whether it actually works.",
  ],
  focus: [
    "Applied ML: computer vision, retrieval and LLM systems",
    "Full-stack product engineering in TypeScript and Python",
    "Owning products end to end — from users to deployment",
  ],
};

export const experience: Experience[] = [
  {
    org: "HashMetrik",
    role: "Co-Founder & Technical Developer",
    period: null,
    type: "Company",
    summary:
      "Co-founded a digital marketing agency and built the platform it runs on.",
    points: [
      "Built and grew the agency with my co-founder, serving 13 customers.",
      "Designed and built the company’s web platform in React, TypeScript and TanStack Start, including a multi-step consultation-booking flow.",
      "Implemented a Zod-validated server-side lead pipeline into Cloud Firestore (Firebase Admin SDK) with email notifications, and locked down client access with deny-by-default security rules.",
      "Migrated the backend from Supabase to Firebase and removed unused authentication scaffolding.",
    ],
    stack: ["React", "TypeScript", "TanStack Start", "Firebase", "Firestore", "Tailwind CSS"],
    pending: [
      "Add start date (and end date if applicable).",
      "Add the services you delivered for clients (e.g. websites, SEO, social) — only what you personally did.",
      "Add the official website link once the domain is confirmed.",
    ],
  },
  {
    org: "CentrePitch",
    orgNote: "VIT Technology Business Incubator",
    role: "App Developer",
    period: "Dec 2025 – Feb 2026",
    type: "Startup",
    summary:
      "Worked on the startup’s mobile app MVP across the Flutter frontend and supporting backend work.",
    points: [
      "Implemented the app’s onboarding flow (5+ screens) in Flutter and Dart using stateless and stateful widgets.",
      "Built a reusable component library in Figma (30+ components) used across 20+ app screens, keeping design and implementation consistent.",
      "Created interactive prototypes for user-testing sessions with stakeholders.",
      "Contributed to backend development for the MVP alongside the frontend work.",
    ],
    stack: ["Flutter", "Dart", "Figma"],
    pending: [
      "Backend: name the technologies, APIs or databases you worked with and what you built. Until then this stays generic.",
      "Your résumé lists the title as “Frontend Designer and Developer”; the portfolio uses “App Developer” as you requested — align the two.",
      "Counts (5+ screens, 30+ components, 20+ screens) are taken from your résumé — confirm they are still accurate.",
    ],
  },
  {
    org: "Independent client",
    role: "Freelance Web Developer",
    period: null,
    type: "Freelance",
    summary:
      "Designed and built a website for a business client as an independent freelance engagement.",
    points: [],
    stack: [],
    pending: [
      "Add 2–3 bullets: what the site does, what you built, and how it was delivered (e.g. design, development, deployment) — only what is true.",
      "Client name (or a description if confidential), live URL, dates, features and exact tech stack.",
      "Confirm the client is happy to be named and linked.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "Java", "Dart", "SQL"] },
  {
    group: "Machine learning",
    items: ["PyTorch", "PyTorch Lightning", "segmentation-models-pytorch", "Hugging Face", "ONNX Runtime", "scikit-learn", "XGBoost", "NumPy", "Pandas"],
  },
  {
    group: "LLM & retrieval",
    items: ["Retrieval-augmented generation", "ChromaDB", "Sentence Transformers", "LangChain", "Groq", "Ollama"],
  },
  { group: "Frontend", items: ["React", "TanStack Router / Start", "Vite", "Tailwind CSS", "Flutter", "React Native"] },
  { group: "Backend & data", items: ["FastAPI", "Node.js", "Express", "Firebase", "Cloud Firestore", "MongoDB", "REST APIs"] },
  { group: "Infrastructure", items: ["Docker", "GitHub Actions", "Render", "Streamlit Cloud", "Cloudflare Pages", "Vercel"] },
  { group: "Practice", items: ["Data structures & algorithms", "Object-oriented design", "Testing with pytest", "Figma"] },
];

export const education = {
  school: "Vellore Institute of Technology (VIT), Vellore",
  degree: "Integrated M.Tech, Software Engineering",
  period: "2023 – 2028",
  detail: "CGPA 8.39 / 10 (through semester 5)",
};
