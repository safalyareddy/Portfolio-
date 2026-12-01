# Portfolio content strategy

> **Update 2026-12-01 — full redesign.** The site is now a single warm-ivory page in this order: Profile → Experience (HashMetrik, CentrePitch, Vastex) → Selected Projects (GeoVision AI, ByteVault, AskPDF) → Technical Skills & Coding Profiles → Leadership & Certifications → Contact. HashMetrik is no longer a project. It appears only in Experience, and `/projects/hashmetrik` redirects there. DocuMind is now AskPDF, and `/projects/documind-ai` redirects to `/projects/askpdf`. GeoVision metrics are labelled historical: `research/reports/01_AUDIT.md` found validation leakage, and spatial-fold experiments are in progress. Sections below describe the earlier version where they differ.


_Last verified: 2026-11-30. The site's copy lives in `src/data/`; this document explains the choices, where each fact came from, and what still needs confirming._

---

## 1. Positioning

**What the evidence shows**

| Signal | Evidence |
| --- | --- |
| Applied ML with real rigour | GeoVision AI: 4 architectures, held-out test split, validation-only threshold calibration, confusion-matrix diagnosis, documented limitations, SHA-256-verified checkpoints, ONNX parity checks. |
| LLM / retrieval engineering | DocuMind AI: page-aware ingestion, hybrid reranking that measurably fixed a retrieval failure, grounded refusals, hardened admin API, deployed on Render. |
| Product + business ownership | HashMetrik: co-founded the agency, 13 customers, built and secured the whole platform, ran a backend migration. |
| Shipping in a team | CentrePitch (VIT TBI startup): Flutter MVP, design system, stakeholder prototypes, backend contribution. |

**Recommended positioning:** _a software engineer who owns products end to end, with depth in applied ML._

Lead with "builder who ships" and let the ML depth prove itself in the case studies. The four-part title (Software Engineer · Full-Stack Developer · AI/ML Engineer · Product Builder) appears once, as a sub-line under the name, so the hero stays clean. The rest of the site avoids "student portfolio" signals: no course lists or GPA in the hero, education sits in About, and every project is framed as problem → decisions → measured outcome.

The strongest differentiator is the combination of **measured ML work** and **real customers**. Most student portfolios have one or the other.

---

## 2. Headline

> **Safalya Chennuru**
> Software Engineer · Full-Stack Developer · AI/ML Engineer · Product Builder

Alternative one-liners (for LinkedIn or the OG image):
- "I build software products end to end — from ML models to the interfaces people use."
- "Software engineer building ML systems and full-stack products."

## 3. Hero introduction (as implemented)

> I build software products end to end. Recently: **satellite water-body segmentation** in PyTorch, a **retrieval-augmented PDF assistant** with grounded citations, and the platform behind **HashMetrik**, the digital marketing agency I co-founded.

Calls to action: **View selected work** (primary) · **Résumé** · **GitHub**.

## 4. About

Three short paragraphs (see `about` in `src/data/profile.ts`): who you are and how you work; the ML-meets-product focus with concrete examples; the HashMetrik founder experience and what it taught you. A side panel holds education and three focus areas.

## 5. Flagship projects

Full case studies (problem, what I built, contribution, architecture, decisions, outcomes, stack, links) are in `src/data/projects.ts` and render at `/projects/<slug>`. Summary of sources:

### GeoVision AI — `/projects/geovision-ai`
- **Verified from:** `GEOVISION_AI` repo — `src/models.py`, `src/loss.py`, `src/train.py`, `app.py`, `reports/benchmark-results.csv`, `reports/model-evaluation.md`, README.
- **Headline metrics used:** water recall 54.24% (champion FPN + Focal Tversky) vs 29.76% (UNet++ baseline); micro Dice 0.6323; false negatives 332,710 → 216,760 (−34.8%). Test split: 54 tiles, 256×256, 3.54M pixels. Dataset: 414 tiles, 5.34% water.
- **Deliberately not used:** "136 tests" (README claim; I counted 109 test functions across 12 files — parametrisation may explain the gap). The older résumé figures (IoU 0.72 / Dice 0.84, TensorFlow) — they come from a different version and protocol.
- **Links:** GitHub ✅ public · Hugging Face ✅ 200 OK · Streamlit ❌ **down** ("gone over its resource limits") — link hidden until fixed.

### DocuMind AI — `/projects/documind-ai`
- **Verified from:** repo (now `safalyareddy/askpdf`, renamed from `documind-ai`) — `core/pdf_processor.py`, `core/retrieval.py`, `core/generation.py`, `main.py`, `config.yaml`, `requirements.txt`, tests, `EVALUATION_REPORT.md`.
- **Stack confirmed:** FastAPI, pypdf, LangChain text splitters (600/120), ChromaDB, sentence-transformers `BAAI/bge-small-en-v1.5`, OpenAI-compatible client (Groq Llama 3.1 8B) + Ollama, Docker, Render. 37 pytest functions.
- **Metrics used, with caveat:** Recall@5 57.1% → 100%, MRR 0.905, page attribution 100% — on a small evaluation set built from two documents. The site says so explicitly.
- **Links:** Render app ✅ (health endpoint 200) · GitHub ✅.

### HashMetrik — `/projects/hashmetrik`
- **Verified from:** private repo `safalyareddy/Hashmetrik` — `package.json`, `src/lib/leads.functions.ts`, `src/lib/lead.service.ts`, `firestore.rules`, `MIGRATION.md`, routes.
- **Stack confirmed in that repo:** React 19, TypeScript, TanStack Start/Router, Vite, Tailwind CSS v4, Radix UI, Framer Motion, Firebase Admin SDK, Firestore, Zod, Nodemailer.
- **Business facts used:** co-founder; 13 customers (from you). No revenue, conversion, campaign or testimonial claims.
- **Not published:** website URL and GitHub (private). See §12.

## 6. Experience

| Role | Status |
| --- | --- |
| **HashMetrik** — Co-Founder & Technical Developer | Bullets verified from repo + your info. Dates missing. |
| **CentrePitch, VIT TBI** — App Developer (Dec 2025 – Feb 2026) | Flutter/Dart/Figma bullets from your résumé. Backend contribution stated generically until you name the technologies. |
| **Freelance Web Developer** | Shown with a one-line summary only. Client, URL, stack and bullets needed. |

## 7. Skills (grouped)

Languages · Machine learning · LLM & retrieval · Frontend · Backend & data · Infrastructure · Practice. Every item appears in one of your repositories or your résumé. Review before publishing and remove anything you would not be comfortable being interviewed on.

## 8. Education

Vellore Institute of Technology (VIT), Vellore — Integrated M.Tech, Software Engineering, 2023–2028 — CGPA 8.47/10 (updated 2026-12-01).

## 9. Contact

Email (primary), GitHub, Hugging Face, LinkedIn (a non-clickable "Coming soon" row until `site.linkedin` is set), and a contact form. The form opens the visitor's mail client by default; set `VITE_CONTACT_FORM_ENDPOINT` to a free Formspree/Web3Forms endpoint for direct submission. Your phone number is intentionally **not** published.

## 10. Navigation & page structure

Primary navigation is deliberately minimal: **Résumé · Experience · Contact**. Résumé comes first as the only outlined control. Selected work has no nav item; it's reached from the hero's **Contents** list.

```
/                    Home
  hero               Name, role, intro, Résumé / Explore work / Get in touch
  #work              Selected work (3 project cards → case studies)
  #experience        Timeline                                  [nav]
  #profile           Profile statement, education, LeetCode placeholder, capability map
  #contact           Email, profile links, form                [nav]
/projects/geovision-ai
/projects/documind-ai
/projects/hashmetrik
/*                   404
```
- Desktop: Résumé, then Experience and Contact. A pink dot marks the section in view.
- ≤760px: the Résumé pill stays in the header next to a "Menu" toggle, which opens a full-screen serif index.
- Résumé: when `public/resume.pdf` exists, every Résumé button opens it in a new tab. Otherwise the buttons open an email titled "Résumé request" (see `src/hooks/useResume.ts`).

## 11. SEO & metadata

- **Title:** Safalya Chennuru — Software Engineer, Full-Stack & AI/ML
- **Description:** Software engineer and product builder at VIT Vellore. Satellite image segmentation with PyTorch, retrieval-augmented document Q&A with FastAPI and ChromaDB, and co-founder of the digital marketing agency HashMetrik.
- Per-route `<title>`, description, canonical and OG tags (`useMeta`).
- `og-image.png` (1200×630), `favicon.svg`, `robots.txt`, `sitemap.xml`, JSON-LD `Person` schema.
- Limitation: this is a client-rendered SPA, so social previews use the home page tags for every URL. If per-project previews matter later, add pre-rendering (e.g. `vite-plugin-prerender` or a static-generation step).

## 12. Visual assets to add

| Asset | Project | Notes |
| --- | --- | --- |
| Streamlit app screenshot (upload → mask → area) | GeoVision | Once the app is back up. 16:10, dark browser chrome. |
| Prediction overlay ✅ | GeoVision | Already used (`prediction_overlay_sample.png`). |
| Baseline confusion matrices ✅ | GeoVision | Already used; shows the problem the losses fixed. |
| Champion-vs-baseline recall bar chart | GeoVision | Generate from `benchmark-results.csv` on the **test** split. The repo's `benchmark_comparison.png` and PR curve were not used: one shows baselines only, the other is on the validation split. |
| Chat screenshot with dual-page citation | DocuMind | e.g. "…PDF page 4 (printed page 3)". |
| Architecture diagram (ingest → embed → retrieve → generate) | DocuMind | Simple SVG; the site currently renders it as a text flow. |
| 30-second screen recording | DocuMind | Ask → answer → click citation. Host as MP4 in `public/` (<5 MB) or link to YouTube. |
| Site screenshots: home + booking wizard | HashMetrik | Desktop + mobile pair. |
| Lead-pipeline diagram | HashMetrik | Form → server fn (Zod) → Firestore + email. |

## 13. Information to confirm before publishing

**Blocking (affects what is public):**
1. **HashMetrik domain.** `hashmetrik.in` serves a **Next.js site on Vercel** with matching branding (coral theme, `/book`, `/links`, `info@hashmetrik.in`). `hashmetrik.com` serves a **WordPress** site titled "HashMetrik". Your TanStack repo's sitemap points to `hashmetrik.com`. Which one is the agency's official site?
2. **HashMetrik live stack.** If the live site is the Next.js version, the stack on the case study needs updating (currently describes the TanStack Start repo).
3. **GeoVision live app** is down (Streamlit resource limit). Fix, then re-enable the link in `src/data/projects.ts`.
4. **Public name and email:** "Safalya Chennuru" and `safalyaworkspace@gmail.com` (from your résumé). Confirm both.
5. **Résumé PDF:** add an up-to-date file. The existing `Safalya_Resume_ATS.pdf` / `.docx` contain the outdated GeoVision metrics and your phone number.

**Content gaps:**
6. LinkedIn URL → `site.linkedin`. LeetCode username and real solved counts → `site.leetcode` (the card shows "—" and "Profile integration coming soon" until then; the heatmap never shows invented activity).
7. HashMetrik: start date, co-founder name/link (with consent), services you personally delivered.
8. CentrePitch: backend technologies and what you built; confirm title "App Developer" vs résumé's "Frontend Designer and Developer"; confirm 5+/30+/20+ counts.
9. Freelance: client (or anonymised description), URL, dates, features, stack, permission to name.
10. DocuMind naming: DocuMind AI vs AskPDF (repo is now `askpdf`).
11. The contact section says you're open to SWE/ML internships and roles — confirm that's what you want to say.

## Verified vs. assumed

| Statement | Basis |
| --- | --- |
| All model metrics, dataset sizes, test counts, stacks | Read from repositories on 2026-11-30 |
| DocuMind is live | `/health` returned 200 on 2026-11-30 |
| GeoVision Streamlit app is down | Loaded in browser on 2026-11-30 |
| 13 HashMetrik customers; co-founder role | Provided by you |
| CentrePitch bullets and dates | Your résumé (`chennuru_safalya_resume.docx`) |
| Backend work at CentrePitch | Provided by you; specifics unknown |
| Freelance project exists | Provided by you; specifics unknown |
| HashMetrik live site's codebase | **Unverified** (see §13.1–2) |
