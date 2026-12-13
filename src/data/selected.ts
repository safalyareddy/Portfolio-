/**
 * The three selected projects as shown on the homepage. Deeper detail for
 * GeoVision AI and AskPDF lives in their case studies (src/data/projects.ts).
 *
 * Sources (checked 2026-12-01):
 *  GeoVision AI — GEOVISION_AI repo: reports/benchmark-results.csv, research/reports/01_AUDIT.md
 *  ByteVault    — ByteVault- repo: README.md, docs/benchmark-report.md, docs/implementation-status.md
 *  AskPDF       — askpdf repo: core/*.py, EVALUATION_REPORT.md; live /health returned 200
 */
export type Link = { label: string; href: string; live?: boolean };
export type Selected = {
  n: string;
  slug: string;
  name: string;
  kind: string;
  line: string;
  highlights: string[];
  stack: string[];
  links: Link[];
  caseStudy?: string;
  evidence:
    | { kind: "metrics"; title: string; rows: { value: string; label: string }[]; note: string }
    | { kind: "repair"; title: string; rows: { run: string; detect: string; repair: string }[]; note: string }
    | { kind: "delta"; title: string; before: number; after: number; extra: string; note: string };
};

export const selected: Selected[] = [
  {
    n: "01",
    slug: "geovision-ai",
    name: "GeoVision AI",
    kind: "Computer vision · Sentinel-2",
    line: "Segments surface water in Sentinel-2 satellite tiles and estimates its area, behind a Streamlit app with verified model weights.",
    highlights: [
      "Trained and compared FPN, UNet++, DeepLabV3+ (ResNet-34) and SegFormer (MiT-B0) under one protocol, with recall-first Tversky losses for a dataset where only ~5% of pixels are water.",
      "Ships checkpoints from Hugging Face at a pinned revision with SHA-256 verification, served through PyTorch or ONNX Runtime with matching masks.",
      "Audited the evaluation itself: found the original validation split leaked into training and moved the ongoing experiments to leak-free spatial folds.",
    ],
    stack: ["PyTorch", "segmentation-models-pytorch", "Hugging Face", "ONNX Runtime", "Streamlit", "Docker"],
    links: [
      { label: "Live app", href: "https://ai-geovision.streamlit.app/", live: true },
      { label: "GitHub", href: "https://github.com/safalyareddy/GEOVISION_AI" },
      { label: "Model weights", href: "https://huggingface.co/safalya06/geovision-water-segmentation-models" },
    ],
    caseStudy: "/projects/geovision-ai",
    evidence: {
      kind: "metrics",
      title: "Historical test result",
      rows: [
        { value: "54.2%", label: "water recall" },
        { value: "75.8%", label: "water precision" },
        { value: "0.632", label: "Dice (pixel-level)" },
        { value: "0.462", label: "IoU (pixel-level)" },
      ],
      note: "Champion FPN on the 54-tile test scene, τ 0.50. That scene was seen during earlier development, so this is a diagnostic. Spatial-validation experiments are in progress — no new results yet.",
    },
  },
  {
    n: "02",
    slug: "bytevault",
    name: "ByteVault",
    kind: "Distributed systems",
    line: "A self-healing distributed object store: files are split into checksummed chunks, replicated across storage nodes, and repaired automatically when a node fails.",
    highlights: [
      "Stores every object as SHA-256-checksummed 4 MiB chunks with three verified replicas on distinct storage nodes; downloads are re-hashed before they are served.",
      "Detects failures from signed heartbeats and repairs under-replicated chunks from verified copies, with scrubbing, node drain and reconciliation.",
      "Publishes domain events to Kafka through a transactional outbox, with idempotent consumers, a dead-letter queue and replay; PostgreSQL holds the authoritative metadata.",
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka", "Docker Compose", "React", "TypeScript"],
    links: [{ label: "GitHub", href: "https://github.com/safalyareddy/ByteVault-" }],
    evidence: {
      kind: "repair",
      title: "Node loss → repair, measured",
      rows: [
        { run: "1", detect: "43.9 s", repair: "4.4 s" },
        { run: "2", detect: "42.8 s", repair: "9.3 s" },
        { run: "3", detect: "44.1 s", repair: "11.8 s" },
      ],
      note: "16 MiB object, single host, 4 storage nodes. Detection reflects the configured 45 s offline threshold; every download afterwards was verified.",
    },
  },
  {
    n: "03",
    slug: "askpdf",
    name: "AskPDF",
    kind: "Retrieval-augmented generation",
    line: "Ask questions about a set of PDFs in plain language and get answers grounded in the documents, each citing the PDF page and the printed page number.",
    highlights: [
      "Page-aware ingestion with pypdf: chunks keep their page, printed page number and section heading, and table-of-contents pages are filtered out.",
      "Retrieval with BAAI bge-small-en-v1.5 embeddings in ChromaDB, then a hybrid lexical and heading-aware rerank — the fix for tables of contents outranking real sections.",
      "Generation through Groq-hosted Llama 3.1 or a local Ollama model; when the evidence is missing, it refuses instead of guessing. FastAPI service deployed on Render.",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Sentence Transformers", "Groq", "Ollama", "Docker"],
    links: [
      { label: "Live app", href: "https://askpdf-omega.vercel.app/", live: true },
      { label: "GitHub", href: "https://github.com/safalyareddy/askpdf" },
    ],
    caseStudy: "/projects/askpdf",
    evidence: {
      kind: "delta",
      title: "Recall@5, before → after rerank",
      before: 57.1,
      after: 100,
      extra: "MRR 0.905 · page attribution 100%",
      note: "Small ground-truth set built from two documents — a regression check, not a general claim. The free host sleeps when idle, so the first request is slow.",
    },
  },
];
