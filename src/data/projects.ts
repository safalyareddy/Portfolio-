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
  /** Documented limitations / open work — only what the repo or owner states. */
  limitations: string[];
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
      { value: "75.8%", label: "water precision" },
      { value: "54.2%", label: "water recall — up from 29.8% for the UNet++ baseline" },
      { value: "0.6323", label: "Dice (micro, pixel-level)" },
      { value: "0.4624", label: "IoU (micro, pixel-level)" },
    ],
    metricsNote:
      "Historical result: champion FPN (ResNet-34, Focal-Tversky) on the 54-tile test scene at threshold 0.50 (reports/benchmark-results.csv). That scene was inspected during earlier development, so treat these as a diagnostic rather than a pristine benchmark. Spatial-validation experiments are in progress; no new results are published yet.",
    problem: [
      "Water detection from optical satellite imagery underpins flood monitoring, reservoir tracking and drought assessment — but land dominates every scene. Across the 414-tile dataset only 5.34% of pixels are water.",
      "That imbalance makes pixel accuracy misleading: predicting “land” everywhere scores 86.6% accuracy on the test split while finding zero water. Standard decoders also tend to lose thin rivers and shoreline detail through repeated downsampling.",
    ],
    built: [
      "A reproducible training pipeline with a seeded 306 / 54 / 54 train–validation–test split, YAML-driven configs, and PyTorch Lightning training with checkpointing and early stopping.",
      "Four interchangeable models behind a single build_model() factory: FPN, UNet++ and DeepLabV3+ on ResNet-34 encoders, and SegFormer on a MiT-B0 encoder.",
      "Dice-Focal, Tversky and Focal-Tversky loss implementations that trade a little precision for substantially better recall on the minority (water) class.",
      "An evaluation suite reporting precision, recall, macro and micro Dice/IoU and full confusion counts, plus a threshold sweep.",
      "A Streamlit dashboard for uploading tiles, switching architecture and inference engine (PyTorch or ONNX Runtime), tuning the decision threshold, and estimating water surface area.",
    ],
    contribution: [
      "Designed the experiment plan and diagnosed the baseline failure mode (high accuracy, very low recall) from confusion-matrix analysis.",
      "Audited the data splits, found validation leakage, and designed a leak-free spatial-fold protocol for the ongoing experiments.",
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
      { title: "Audit the evaluation, not just the model", detail: "A later audit found the original validation tiles overlap the training tiles (all are windows of one scene), so they could not fairly rank models or pick thresholds. I am re-running experiments on four leak-free spatial folds, keeping the second scene for a single final test." },
      { title: "Two inference engines with parity checks", detail: "Every model is exported to ONNX and checked for mask agreement against PyTorch, giving a lighter CPU runtime without changing outputs." },
      { title: "Refuse to guess", detail: "The app never runs with unverified or random weights, and labels area estimates as approximate when imagery has no geospatial tags." },
    ],
    outcomes: [
      "Champion FPN + Focal-Tversky model: 91.56% pixel accuracy, 75.81% water precision, 54.24% water recall, micro Dice 0.6323, micro IoU 0.4624.",
      "Relative to the UNet++ baseline, water recall rose by 24.5 percentage points and false-negative pixels fell from 332,710 to 216,760.",
      "All four models run under both PyTorch and ONNX Runtime with matching masks on the repository’s parity tiles.",
    ],
    limitations: [
      "The dataset covers specific regions; generalisation to unseen geographies is not claimed without fine-tuning.",
      "RGB optical input only — cloud, haze and sun glint degrade results. Operational systems pair optical imagery with SAR (Sentinel-1) or SWIR-based indices such as MNDWI.",
      "Area in km² assumes the nominal 10 m Sentinel-2 pixel unless the upload carries GeoTIFF scale tags.",
      "Only two independent scenes exist in the data: one for training (cut into overlapping tiles) and one for testing — so no broad geographic generalisation is claimed.",
      "Recall of 54% means almost half of water pixels are still missed on the test scene; in an earlier analysis, none of 37 water bodies smaller than 50 px were detected.",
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
    slug: "askpdf",
    name: "AskPDF",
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
    ],
    limitations: [
      "The retrieval benchmark is small — ground truth built from two documents — so it guards against regressions rather than proving general accuracy.",
      "Mean end-to-end latency was ~17 s on CPU with a local 8B model; the hosted Groq path is faster but depends on a third-party API.",
      "Uploads are admin-only (header key), so public visitors can query existing documents but not add their own.",
      "Free-tier hosting sleeps when idle, so the first request after a pause is slow.",
    ],
    pending: [
      "The repo’s homepage field points to askpdf-omega.vercel.app (an older Vercel frontend); the README now says everything is served from Render. Update or remove the homepage field.",
      "Uploads are admin-only (X-Admin-Key). Consider a public demo document so recruiters can try it without a key.",
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
