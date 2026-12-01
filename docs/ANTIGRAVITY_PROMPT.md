# Implementation brief for Antigravity

> **Superseded in part (2026-12-01).** The visual system is now a warm ivory editorial theme: `--bg #f2f0e9`, ink `#262820`, secondary `#66685f`, olive `#68735a`, borders `#d5d2c8`. Pink is gone. The page order is Profile → Experience → Selected Projects → Skills & Coding Profiles → Leadership & Certifications → Contact. `src/styles/global.css` and `src/pages/Home.tsx` are the source of truth. The dark-theme design notes below are historical.


Copy everything below the line into Antigravity. It describes the portfolio already in this repository so the agent can maintain or extend it without drifting from the design or inventing content.

---

You are working in an existing repository: **`safalyareddy/Portfolio-`**, cloned locally at `~/Desktop/Projects/Safalya-Portfolio`. It is the personal portfolio of Safalya Chennuru, an Integrated M.Tech Software Engineering student at VIT Vellore (2023–2028), positioned as **Software Engineer · Full-Stack Developer · AI/ML Engineer · Product Builder**. Read `README.md`, `docs/PORTFOLIO_STRATEGY.md` and everything in `src/` before changing anything.

## Non-negotiable rules
1. **Never invent facts.** No new metrics, dates, clients, testimonials, revenue, technologies or deployments. All copy lives in `src/data/`; if information is missing, add it to that entry's `pending` array (rendered only in dev) instead of guessing.
2. Do not publish a HashMetrik URL until the owner confirms the domain (see strategy doc §13).
3. Do not re-add the GeoVision "Live app" link until https://ai-geovision.streamlit.app/ loads without the resource-limit error.
4. Never commit `.env` files, keys or tokens. Never force-push or rewrite history on `main`.
5. Free hosting only: Cloudflare Pages on `safalya.pages.dev`. No paid services or domains.

## Architecture
- React 19 + TypeScript (strict) + Vite. React Router v7 (`createBrowserRouter`).
- Routes: `/` (single-page home with section anchors), `/projects/:slug` (case study), `*` (404).
- No CSS framework: one stylesheet, `src/styles/global.css`, driven by CSS custom properties.
- Fonts self-hosted through `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono`.
- Static output in `dist/`. Cloudflare Pages serves `index.html` for unknown paths (SPA mode), so do **not** add a top-level `404.html`.

```
src/data/site.ts       identity, links, résumé path, SEO defaults (null = hidden)
src/data/projects.ts   Project[] — slug, name, kind, tagline, summary, role, links, stack,
                       metrics, metricsNote, problem, built, contribution, architecture,
                       decisions, outcomes, figures, pending
src/data/profile.ts    about, experience[], skills[], education
src/components/        Layout (header, mobile menu, footer, scroll manager), ContactForm,
                       Reveal, Pending (dev-only notes), Icons (inline SVG)
src/pages/             Home, ProjectPage, NotFound
src/hooks/             useMeta (title/description/canonical/OG per route), useReveal
public/                favicon.svg, og-image.png, robots.txt, sitemap.xml, _headers,
                       projects/<slug>/ figures
```

## Page structure
**Header:** serif brand "Safalya *Chennuru*." Nav order: **Résumé** (outlined pill, first) · Experience · Contact. A small pink dot marks the section in view. Mobile: compact Résumé pill + "Menu" toggle opening a full-screen serif index.

**Home** (a single editorial document on a 12-column grid; the left 3 columns are a margin for folios and metadata):
1. **Hero:** mono masthead rule (Portfolio · role line · location) → the name set at `--t-mega` in Instrument Serif, second line italic and indented to the body column, ending in the pink full stop → margin metadata (studying, co-founded) beside a word-by-word statement → a **Contents** list (01 GeoVision, 02 DocuMind, 03 HashMetrik, 04 Experience) that replaces the usual two buttons.
2. **§ 01 Selected work:** three spreads, each composed differently.
   - GeoVision: evidence first. Four panels from one real test figure (RGB, ground truth, prediction, error map), then text beside a metric ledger.
   - DocuMind: the RAG pipeline diagram is the picture, with text, a Recall@5 before/after bar and the citation format beside it.
   - HashMetrik: the business figure leads ("13", oversized), then a horizontal lead-flow diagram.
3. **§ 02 Experience:** ledger rows (period/type in the margin, serif role, bullets on the right).
4. **§ 03 Profile:** serif statement, education, honest LeetCode placeholder. **§ 04 Capability map:** typeset rows with footnote superscripts linking each tool to the project that uses it.
5. **§ 05 Contact:** oversized "Write to *me*.", email as a large underlined serif link, profile links, and a ruled-line form. The page closes with "End of contents" and a pink end-mark.
6. **Colophon** footer: typefaces, build, hosting, links.

**Case study (`/projects/:slug`):** masthead bar (← Index · Case study 0n/03) → oversized title → kind / lede / summary → facts row (Role · Built with · Links) → numbered sections with titles in the margin: 1 Context, 2 My contribution, 3 Architecture (diagram), 4 Decisions (serif numerals), 5 Evidence, 6 Results (ledger), 7 Limitations, 8 Stack, closed by an end-mark → a large "Next" link to the following case study.

## Design system
- **Signature: the full stop.** The work is "end to end", so every major heading ends in one pink (`--mark #f28ab2`) full stop, and each document closes with a small pink end-mark (■), as magazine articles do. Pink appears **only** there, on focus outlines, on the active-nav dot and on the form-field focus underline. Never use it for fills, backgrounds or text blocks.
- Neutrals: `--bg #0a0a0b`, `--bg-1 #111112`, `--bg-2 #18181a`; ink `--fg #f2eee9`, `--fg-2 #aaa49f`, `--fg-3 #87817c`; hairlines at 11% / 20% / 34% warm white.
- **Type:** Instrument Serif (display, italic emphasis, numerals), Manrope (body/UI), IBM Plex Mono (folios and metadata only). Scale: `--t-mega` clamp(4.25rem, 15.5vw, 15.5rem), `--t-display`, `--t-h2`, `--t-h3`, `--t-lede`. Tight negative tracking on display sizes. Body copy is limited to about 40em.
- **Layout:** 12-column grid, max width 1360px, margin column (cols 1–3) and body column (4–12). Rules instead of boxes: almost nothing has a background or a radius.
- **Controls:** the one button style is a pill outline whose fill wipes up from the baseline on hover. Links are "arrow links" (an underline draws in and the arrow travels).

## Motion system
- Tokens: `--dur-1` 140ms, `--dur-2` 260ms, `--dur-3` 480ms, `--dur-4` 900ms; `--ease cubic-bezier(.22,1,.36,1)`, `--ease-io cubic-bezier(.65,0,.35,1)`; `--stagger` 60ms.
- `Reveal` modes:
  - `rise`: fade + 24px.
  - `type`: each `<Line>` slides out of a mask.
  - `clip`: the inner layer unclips upward and settles from 1.12× scale. Observe the unclipped wrapper, because a fully clipped element never intersects.
- Diagram stages stagger in; before/after bars grow from zero.
- Hover: contents rows shift right and gain the full stop; role titles do the same; arrows travel.
- Everything is hidden only under `html.js`. `prefers-reduced-motion` removes all movement and keeps every state.

## Responsive behaviour
- ≤ 860px: About and Contact collapse to one column.
- ≤ 900px: the grid collapses to one column; margin content moves above the body. ≤ 760px: the header shows the Résumé pill and a 'Menu' toggle that opens a full-screen serif index (scroll locked; closes on Esc, a link tap or a route change; the scroll starts after the menu closes).
- No horizontal scroll at 320px. All tap targets ≥ 44px.

## Accessibility
- Skip link to `#main`; landmarks (`header`, `nav[aria-label]`, `main`, `footer`); one H1 per page; sections labelled by their headings.
- Visible `:focus-visible` outline in `--focus`. Hash navigation moves focus to the target section (`tabIndex=-1`).
- Text contrast ≥ 4.5:1 on all backgrounds (`--text-3` is the lowest and passes on `--bg`).
- Images have descriptive alt text and explicit width/height. Icons are `aria-hidden`.
- Form: labelled inputs, inline errors linked by `aria-describedby`, `aria-invalid`, focus moves to the first invalid field, status announced via `role="status"`.

## SEO
- Defaults in `index.html`: title, description, canonical, OG/Twitter tags with `og-image.png` (1200×630), JSON-LD `Person`.
- `useMeta` updates title, description, canonical and OG per route.
- `public/sitemap.xml` must list `/` and every `/projects/<slug>`; update it when projects change. `robots.txt` references it.

## Contact form requirements
- Fields: name (required), email (required, validated), message (required, ≥10 chars), hidden honeypot `company`.
- If `VITE_CONTACT_FORM_ENDPOINT` is set at build time, POST JSON `{name, email, message}` with `Accept: application/json`; show success/error messages; on error, offer the direct email address.
- If unset, open `mailto:` with subject and body pre-filled. No data is stored by the site.
- Never expose a phone number.

## Deployment requirements
- Cloudflare Pages, Git-connected to `safalyareddy/Portfolio-`, project name `safalya` → `https://safalya.pages.dev`. If that name is unavailable, **stop and ask** before choosing another.
- Production branch `main`; build command `npm run build`; output `dist`; env `NODE_VERSION=22`; optional `VITE_CONTACT_FORM_ENDPOINT`.
- `public/_headers` sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, and immutable caching for `/assets/*`.

## Definition of done for any change
1. `npm run build` passes with no TypeScript errors.
2. `npm run dev`: check `/`, every `/projects/<slug>`, an unknown route, all nav anchors (including from a case study back to `/#work`), the mobile menu at 375px, and the contact form's validation.
3. No new facts without a source; unconfirmed items go in `pending`.
4. Review `git status` and the diff; commit with a descriptive message; push to `main` without force.
