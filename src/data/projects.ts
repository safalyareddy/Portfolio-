/**
 * Flagship project content.
 *
 * Every technical claim and metric here was checked against the project's own
 * repository (code, configs, and committed evaluation reports) on 2026-11-30.
 * Items in `pending` are notes for the author and render only in `npm run dev`.
 */

export type Link = { label: string; href: string };
export type Metric = { value: string; label: string };
export type Step = { title: string; detail: string };
export type Figure = { src: string; alt: string; caption: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  summary: string;
  role: string;
  links: Link[];
  stack: string[];
  metrics: Metric[];
  metricsNote?: string;
  problem: string[];
  built: string[];
  contribution: string[];
  architecture: Step[];
  decisions: Step[];
  outcomes: string[];
  figures?: Figure[];
  pending?: string[];
};

export const projects: Project[] = [
  {
    slug: "geovision-ai",
    name: "GeoVision AI",
    kind: "Computer vision · ML platform",
    tagline: "Surface-water segmentation from Sentinel-2 satellite imagery.",
    summary:
      "A PyTorch platform that trains, benchmarks and serves four semantic-segmentation architectures for detecting water bodies in Sentinel-2 tiles — with recall-focused losses for heavy class imbalance, verified checkpoints on Hugging Face, and a Streamlit app for interactive inference.",
    role: "Sole developer — data pipeline, modelling, evaluation, packaging and deployment",
    links: [
      // Re-add once the Streamlit app is back up:
      // { label: "Live app", href: "https://ai-geovision.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/safalyareddy/GEOVISION_AI" },
      { label: "Model weights", href: "https://huggingface.co/safalya06/geovision-water-segmentation-models" },
    ],
    stack: [
      "Python",
      "PyTorch",
      "PyTorch Lightning",
      "segmentation-models-pytorch",
      "Hugging Face Transformers",
      "ONNX Runtime",
      "Streamlit",
      "Docker",
      "pytest",
      "GitHub Actions",
    ],
    metrics: [
      { value: "54.2%", label: "water recall (champion FPN), up from 29.8% for the UNet++ baseline" },
      { value: "0.632", label: "micro Dice on the held-out test split" },
      { value: "34.8%", label: "fewer false-negative water pixels than the baseline" },
      { value: "4", label: "architectures served through PyTorch and ONNX Runtime" },
    ],
    metricsNote:
      "Measured on 54 held-out 256×256 test tiles (3.54M pixels) at threshold 0.50. Source: reports/benchmark-results.csv in the repository.",
    problem: [
      "Water detection from optical satellite imagery underpins flood monitoring, reservoir tracking and drought assessment — but land dominates every scene. Across the 414-tile dataset only 5.34% of pixels are water.",
      "That imbalance makes pixel accuracy misleading: predicting “land” everywhere scores 86.6% accuracy on the test split while finding zero water. Standard decoders also tend to lose thin rivers and shoreline detail through repeated downsampling.",
    ],
    built: [
      "A reproducible training pipeline with a seeded 306 / 54 / 54 train–validation–test split, YAML-driven configs, and PyTorch Lightning training with checkpointing and early stopping.",
      "Four interchangeable models behind a single build_model() factory: FPN, UNet++ and DeepLabV3+ on ResNet-34 encoders, and SegFormer on a MiT-B0 encoder.",
      "Dice-Focal, Tversky and Focal-Tversky loss implementations that trade a little precision for substantially better recall on the minority (water) class.",
      "An evaluation suite reporting precision, recall, macro and micro Dice/IoU and full confusion counts — plus threshold calibration performed only on the validation split.",
      "A Streamlit dashboard for uploading tiles, switching architecture and inference engine (PyTorch or ONNX Runtime), tuning the decision threshold, and estimating water surface area.",
    ],
    contribution: [
      "Designed the experiment plan and diagnosed the baseline failure mode (high accuracy, very low recall) from confusion-matrix analysis.",
      "Implemented the model factory, loss functions, training loop, evaluation and ONNX export scripts.",
      "Published versioned checkpoints to Hugging Face and pinned the app to a specific Hub revision with SHA-256 verification on download.",
      "Built input validation that rejects ordinary photographs and distinguishes GeoTIFF-referenced area estimates from nominal 10 m/pixel approximations.",
      "Containerised the app and set up pytest and a GitHub Actions CI pipeline.",
    ],
    architecture: [
      { title: "Data", detail: "Sentinel-2 RGB tiles and binary water masks → seeded split script → SatelliteWaterDataset loader with identical preprocessing for training and evaluation." },
      { title: "Models", detail: "build_model() returns FPN, UNet++, DeepLabV3+ (ResNet-34) or SegFormer (MiT-B0); losses are selected per experiment from config." },
      { title: "Training", detail: "PyTorch Lightning trainer with ModelCheckpoint and EarlyStopping; best state dicts saved as .pth and exported to ONNX." },
      { title: "Registry", detail: "Checkpoints hosted on Hugging Face Hub at a pinned revision; each file is verified against a SHA-256 checksum before loading." },
      { title: "Serving", detail: "Streamlit app runs inference in-process through either PyTorch or ONNX Runtime, with an input-validation gate in front of the model." },
    ],
    decisions: [
      { title: "Optimise for recall, not accuracy", detail: "Tversky-family losses weight false negatives more heavily than false positives (α = 0.3, β = 0.7), directly targeting the missed-water failure mode." },
      { title: "Benchmark several architectures, keep one champion", detail: "Running four decoders under the same protocol showed FPN’s multi-scale lateral connections recovering the most water — it became the default model." },
      { title: "Calibrate on validation only", detail: "The alternative threshold (τ = 0.60) was chosen on the validation split and then frozen, so test results are not tuned to the test set." },
      { title: "Two inference engines with parity checks", detail: "Every model is exported to ONNX and checked for mask agreement against PyTorch, giving a lighter CPU runtime without changing outputs." },
      { title: "Refuse to guess", detail: "The app never runs with unverified or random weights, and labels area estimates as approximate when imagery has no geospatial tags." },
    ],
    outcomes: [
      "Champion FPN + Focal-Tversky model: 91.56% pixel accuracy, 75.81% water precision, 54.24% water recall, micro Dice 0.6323, micro IoU 0.4624.",
      "Relative to the UNet++ baseline, water recall rose by 24.5 percentage points and false-negative pixels fell from 332,710 to 216,760.",
      "All four models run under both PyTorch and ONNX Runtime with matching masks on the repository’s parity tiles.",
      "Limitations are documented in the repository: regional dataset, RGB-only optical input (no SAR or SWIR bands), and nominal area estimates without GeoTIFF metadata.",
    ],
    figures: [
      {
        src: "/projects/geovision/prediction_overlay_sample.png",
        alt: "Satellite tile beside its ground-truth water mask and the model’s predicted mask for an inland lake and estuary.",
        caption: "Sample prediction on a held-out test tile (inland lake and estuary).",
        width: 1024,
        height: 256,
      },
      {
        src: "/projects/geovision/confusion_matrices.png",
        alt: "Pixel confusion matrices for the baseline UNet++, DeepLabV3+ and SegFormer-B0 models; most true water pixels are predicted as land.",
        caption:
          "The starting point: baseline confusion matrices on the test split. Each model labels most true water pixels as land — the failure the recall-focused losses were built to fix.",
        width: 1800,
        height: 540,
      },
    ],
    pending: [
      "Live app is DOWN as of 2026-11-30: ai-geovision.streamlit.app shows “This app has gone over its resource limits” (memory). The link is hidden until fixed — e.g. load only the champion model by default, or use the ONNX engine, then re-enable the link above.",
      "Your older résumé quotes IoU 0.72 / Dice 0.84 from an earlier TensorFlow version. The current repo reports different metrics on a different protocol; use only the current numbers.",
    ],
  },
  {
    slug: "documind-ai",
    name: "DocuMind AI",
    kind: "LLM application · RAG",
    tagline: "Grounded question answering over PDFs, with page-level citations.",
    summary:
      "A retrieval-augmented generation service built with FastAPI and ChromaDB. It ingests PDFs page by page, embeds them with BGE-small, retrieves with hybrid dense + lexical reranking, and answers only from retrieved evidence — citing both the PDF page and the printed page number.",
    role: "Sole developer — ingestion, retrieval, generation, API, security and deployment",
    links: [
      { label: "Live app", href: "https://documind-ai-ddt8.onrender.com" },
      { label: "GitHub", href: "https://github.com/safalyareddy/askpdf" },
    ],
    stack: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Sentence Transformers",
      "BAAI/bge-small-en-v1.5",
      "LangChain",
      "pypdf",
      "Groq (Llama 3.1 8B)",
      "Ollama",
      "Docker",
      "Render",
      "pytest",
    ],
    metrics: [
      { value: "100%", label: "Recall@5 after hybrid reranking, up from 57.1%" },
      { value: "0.905", label: "mean reciprocal rank" },
      { value: "100%", label: "page-attribution accuracy" },
      { value: "37", label: "automated pytest cases" },
    ],
    metricsNote:
      "Retrieval metrics come from the repository’s EVALUATION_REPORT.md: a small ground-truth set built from two project reports. Treat them as a regression benchmark, not a general claim.",
    problem: [
      "Asking an LLM about a long PDF invites confident answers that are not in the document. Naive vector search makes it worse: tables of contents and syllabi mention every section title, so they outrank the sections themselves.",
      "Users also need to verify answers quickly, which means citations that match the page number printed on the document — not just the PDF viewer’s page index.",
    ],
    built: [
      "Page-aware ingestion with pypdf: each page is chunked (600 characters, 120 overlap), tagged with its physical and detected printed page number and section heading, and screened for table-of-contents pages.",
      "Dense indexing in ChromaDB using BAAI/bge-small-en-v1.5 sentence embeddings, with a document registry tracking every uploaded file.",
      "Intent-aware retrieval: queries are classified (abstract, summary, comparison, section, general) and routed to a dedicated retrieval strategy.",
      "Hybrid reranking that over-fetches dense candidates and rescores them by dense rank, lexical query overlap and heading matches.",
      "Grounded generation through a provider-agnostic LLM layer — Groq-hosted Llama 3.1 in the cloud, or a local Ollama model — that returns answers with structured citations.",
      "A FastAPI service with a public web UI, an admin portal for uploading and deleting PDFs, health endpoints and interactive OpenAPI docs.",
    ],
    contribution: [
      "Designed the ingestion schema (physical page, printed page, section heading) that makes dual-page citations possible.",
      "Diagnosed table-of-contents pollution in retrieval and implemented TOC detection plus hybrid reranking to fix it.",
      "Built multi-document scoping: ambiguous questions across several PDFs trigger a disambiguation step, and the chosen document persists across follow-up turns via a session ID.",
      "Hardened the admin surface: header key checked with constant-time comparison, %PDF- magic-byte validation, path sanitisation and per-IP rate limiting.",
      "Packaged the service in Docker, deployed it to Render, and wrote the pytest suite and CI workflow.",
    ],
    architecture: [
      { title: "Ingest", detail: "Admin uploads a PDF → validation (magic bytes, filename) → pypdf extracts pages → TOC detection, printed-page and heading extraction → RecursiveCharacterTextSplitter chunks." },
      { title: "Embed & store", detail: "Chunks are embedded with bge-small-en-v1.5 and persisted to ChromaDB with source, page and heading metadata; a registry records document IDs." },
      { title: "Retrieve", detail: "/ask classifies intent, resolves which document(s) are in scope, over-fetches dense candidates and applies hybrid lexical + heading reranking to return the top 5." },
      { title: "Generate", detail: "Retrieved passages feed a grounded prompt to an OpenAI-compatible endpoint (Groq) or Ollama; the response carries formatted citations or a refusal." },
      { title: "Serve", detail: "One FastAPI process serves the SPA, admin portal and REST API from a single Docker image on Render." },
    ],
    decisions: [
      { title: "Small, CPU-friendly embeddings", detail: "bge-small-en-v1.5 keeps indexing and query embedding fast on free-tier CPU hosting while performing well on retrieval." },
      { title: "Rerank instead of trusting cosine similarity", detail: "A cheap lexical and heading-aware rescoring step fixed the TOC-pollution failure without adding a second model." },
      { title: "Provider-agnostic LLM layer", detail: "The same code path talks to Groq in the cloud and Ollama locally, so the app runs fully offline for development." },
      { title: "One deployable unit", detail: "Serving the frontend from FastAPI removes CORS and cross-host configuration, and keeps hosting on a single free service." },
      { title: "Refuse rather than guess", detail: "When retrieved evidence does not support an answer, the generator returns a refusal instead of synthesising one." },
    ],
    outcomes: [
      "Deployed and publicly reachable on Render (health endpoint verified 2026-11-30).",
      "On the repository’s evaluation set, hybrid reranking raised Recall@5 from 57.1% to 100% with MRR 0.905 and 100% page-attribution accuracy.",
      "Known limits are documented in the repository, including context-window constraints and CPU latency (~17 s mean end-to-end with a local 8B model).",
    ],
    pending: [
      "Naming: the repo safalyareddy/documind-ai was renamed to safalyareddy/askpdf and its README brands the product “AskPDF”. Pick one name for both the portfolio and the repo.",
      "The repo’s homepage field points to askpdf-omega.vercel.app (an older Vercel frontend); the README now says everything is served from Render. Update or remove the homepage field.",
      "Uploads are admin-only (X-Admin-Key). Consider a public demo document so recruiters can try it without a key.",
    ],
  },
  {
    slug: "hashmetrik",
    name: "HashMetrik",
    kind: "Company · Full-stack product",
    tagline: "The digital marketing agency I co-founded — and the platform it runs on.",
    summary:
      "HashMetrik is a digital marketing agency I co-founded. Beyond building the business with my co-founder and serving 13 customers, I built its web platform: a React and TanStack Start site with a multi-step consultation-booking flow and a server-side lead pipeline into Firestore and email.",
    role: "Co-founder & technical developer — business, client work and the entire web platform",
    links: [],
    stack: [
      "React 19",
      "TypeScript",
      "TanStack Start",
      "TanStack Router",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "Firebase Admin SDK",
      "Cloud Firestore",
      "Zod",
      "Nodemailer",
    ],
    metrics: [
      { value: "13", label: "customers served" },
      { value: "0", label: "client-side reads allowed on lead data" },
    ],
    problem: [
      "A new agency has to earn trust before it has a track record. It needs a credible web presence, a frictionless way for prospects to book a consultation, and a reliable record of every inbound lead.",
      "Running the company also meant making the technical calls a client would not see: where data lives, who can read it, and what happens when a downstream service fails.",
    ],
    built: [
      "The agency’s marketing site: service positioning, a multi-step consultation booking wizard (/book), a contact page, and a link-in-bio page (/links) for social channels.",
      "A lead pipeline: both forms call one TanStack Start server function that validates input with Zod, writes the lead to Firestore through the Firebase Admin SDK, and sends an email notification with Nodemailer.",
      "Firestore security rules that allow only validated lead creation from the browser and deny every client read, update and delete — privileged access stays on the server.",
      "SEO and PWA basics: sitemap, robots.txt, web manifest and app icons.",
    ],
    contribution: [
      "Co-founded the agency and worked directly with its 13 customers.",
      "Owned the full technical stack: architecture, UI, server functions, data model, security rules and deployment.",
      "Migrated the backend from Supabase to Firebase, removing unused authentication scaffolding instead of porting it, and documented the migration.",
      "Designed failure isolation in the lead flow so an email outage never loses a Firestore write, and a Firestore error does not block the notification.",
    ],
    architecture: [
      { title: "Client", detail: "React 19 + TanStack Router file-based routes, Tailwind CSS with Radix UI primitives, react-hook-form for the booking and contact forms." },
      { title: "Server function", detail: "submitLead (TanStack Start createServerFn, POST) validates the payload against a Zod schema with length limits." },
      { title: "Persistence", detail: "Firebase Admin SDK writes to a leads collection with a server timestamp; client-side rules deny all reads." },
      { title: "Notification", detail: "Nodemailer sends a lead email; each step is wrapped independently so one failure does not cancel the other." },
    ],
    decisions: [
      { title: "Server-side writes only", detail: "Routing lead writes through the Admin SDK keeps credentials off the client and lets the security rules be close to deny-all." },
      { title: "Validate twice", detail: "Zod validates on the server function and Firestore rules re-check field types and lengths, so neither layer trusts the other." },
      { title: "Delete dead code during migration", detail: "The Supabase admin/auth scaffolding had no UI using it, so it was removed rather than re-implemented on Firebase." },
    ],
    outcomes: [
      "The agency has served 13 customers.",
      "Prospects can book a consultation or send an enquiry, and every submission is stored and emailed to the team.",
    ],
    pending: [
      "Confirm the official domain. hashmetrik.in currently serves a Next.js site on Vercel with matching branding (and info@hashmetrik.in), while hashmetrik.com serves a WordPress site — and your TanStack repo’s sitemap points to hashmetrik.com.",
      "Confirm which codebase powers the live site: the private TanStack Start repo, or a newer Next.js version. Update the stack list to match.",
      "Add your founding date, your co-founder’s name/link (with their consent), and the services you personally delivered for clients.",
      "Add client-approved outcomes or testimonials only with written permission.",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
