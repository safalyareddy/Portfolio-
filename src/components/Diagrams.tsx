import type { CSSProperties } from "react";
import { Reveal } from "./Reveal";

/**
 * Architecture drawn in type and hairlines. Every stage and parameter below
 * is taken from the project's own code/config (see docs/PORTFOLIO_STRATEGY.md).
 */
type Stage = { what: string; how: string; tag?: string; out?: boolean };

function Flow({ stages, label }: { stages: Stage[]; label: string }) {
  return (
    <Reveal as="ol" className="flow" aria-label={label}>
      {stages.map((s, j) => (
        <li key={s.what} className={`stage${s.out ? " out" : ""}`} style={{ "--j": j } as CSSProperties}>
          <span className="idx">{String(j + 1).padStart(2, "0")}</span>
          <span className="what">
            {s.what}
            {s.out && <span className="stop">.</span>}
            <span className="how">{s.how}</span>
          </span>
          {s.tag && <span className="tag">{s.tag}</span>}
        </li>
      ))}
    </Reveal>
  );
}

export const ragStages: Stage[] = [
  { what: "Upload", how: "Admin-only endpoint; %PDF- magic-byte and path checks", tag: "FastAPI" },
  { what: "Parse pages", how: "Physical + printed page numbers, section headings, TOC pages flagged", tag: "pypdf" },
  { what: "Chunk", how: "600 characters with 120 overlap, metadata kept per chunk", tag: "LangChain" },
  { what: "Embed & index", how: "Dense vectors persisted with source, page and heading", tag: "bge-small · Chroma" },
  { what: "Retrieve", how: "Intent routing → dense top-15 → hybrid lexical + heading rerank → top-5", tag: "hybrid" },
  { what: "Generate", how: "Grounded prompt; refuses when evidence is missing", tag: "Llama 3.1 · Groq / Ollama" },
  { what: "Cite", how: "Every answer carries PDF page and printed page", tag: "", out: true },
];

export const geoStages: Stage[] = [
  { what: "Data", how: "Sentinel-2 RGB tiles + binary masks; seeded 306 / 54 / 54 split", tag: "414 tiles" },
  { what: "Models", how: "FPN, UNet++, DeepLabV3+ (ResNet-34) and SegFormer (MiT-B0) via one factory", tag: "SMP · HF" },
  { what: "Loss", how: "Dice-Focal, Tversky and Focal-Tversky (α 0.3, β 0.7) against class imbalance", tag: "recall-first" },
  { what: "Train", how: "Lightning with checkpointing and early stopping; ONNX export", tag: "PyTorch" },
  { what: "Registry", how: "Weights on Hugging Face at a pinned revision, SHA-256 verified on load", tag: "HF Hub" },
  { what: "Serve", how: "Streamlit app: input validation → PyTorch or ONNX Runtime → mask + area", tag: "", out: true },
];

export function RagDiagram() {
  return <Flow stages={ragStages} label="AskPDF retrieval-augmented generation pipeline" />;
}
export function GeoDiagram() {
  return <Flow stages={geoStages} label="GeoVision training and inference pipeline" />;
}

/** GeoVision: the four panels of one real held-out test figure, shown separately. */
export function EvidenceStrip() {
  const src = "url(/projects/geovision/prediction_overlay_sample.png)";
  const panels = [
    { n: "a", label: "Sentinel-2 tile (RGB)", pos: "0%" },
    { n: "b", label: "Ground truth", pos: "33.333%" },
    { n: "c", label: "Predicted mask", pos: "66.667%" },
    { n: "d", label: "Error map", pos: "100%" },
  ];
  return (
    <div>
      <div className="strip" role="img" aria-label="A held-out Sentinel-2 test tile, its ground-truth water mask, the predicted mask, and an error map of correct, false-positive and missed water pixels.">
        {panels.map((p, i) => (
          <figure key={p.n} aria-hidden="true">
            <Reveal className="tile" mode="clip" i={i}>
              <span className="panel-img" style={{ "--src": src, "--pos": p.pos } as CSSProperties} />
            </Reveal>
            <figcaption>
              <b>{p.n}</b> {p.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="strip-note">
        One held-out test tile (patch 0010) from the repository’s diagnostics. Error map:
        <span className="k" style={{ background: "#2ca02c" }} />
        correct water
        <span className="k" style={{ background: "#d62728" }} />
        false positive
        <span className="k" style={{ background: "#1f6fd1" }} />
        missed water
      </p>
    </div>
  );
}

/** AskPDF: the citation format documented in the repository README. */
export function CitationSpecimen() {
  return (
    <div className="specimen">
      <span className="mono">Citation format · from the project README</span>
      <p>
        Document.pdf <span>— PDF page 4 (printed page 3)</span>
      </p>
    </div>
  );
}

/** Before/after bar using only reported numbers. */
export function Delta({ label, before, after, unit = "%" }: { label: string; before: number; after: number; unit?: string }) {
  return (
    <Reveal className="delta" aria-label={`${label}: ${before}${unit} before, ${after}${unit} after`}>
      <div className="delta-row">
        <span>Dense only</span>
        <span className="bar">
          <i style={{ "--v": `${before}%` } as CSSProperties} />
        </span>
        <b>
          {before}
          {unit}
        </b>
      </div>
      <div className="delta-row after">
        <span>Hybrid rerank</span>
        <span className="bar">
          <i style={{ "--v": `${after}%` } as CSSProperties} />
        </span>
        <b>
          {after}
          {unit}
        </b>
      </div>
    </Reveal>
  );
}
