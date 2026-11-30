# Implementation brief for Antigravity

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
**Home:** Hero → Selected work (#work) → Experience (#experience) → Skills (#skills) → About + Education (#about) → Contact (#contact) → Footer.
- Hero: status pill (degree · VIT), name as H1, four-part role line in mono/accent, a 2–3 line lede naming the three projects, CTAs: "View selected work" (primary), résumé (download if `site.resume` set, otherwise mailto "Request résumé"), GitHub. Meta row: location, focus, graduating year.
- Work: ordered list of three full-width project cards. Each: index + kind (eyebrow), name (links to case study; whole card is clickable via a stretched pseudo-element), tagline, up to 3 metric tiles, up to 7 stack chips, external links (which sit above the stretched link).
- Experience: timeline rows — left column type + period, right column role, org, summary, bullets, chips.
- Skills: bordered grid of groups, each a mono-uppercase accent heading + chips.
- About: prose (first paragraph larger) + side panel with education and focus bullets.
- Contact: heading, short pitch, list of contact links, and the form.

**Case study (`/projects/:slug`):** back link → eyebrow, H1, tagline, summary, facts (Role, Links) → sections in a 200px label column + content column: Results (metric tiles + metricsNote), Problem, What I built, My contribution, Architecture (pill flow + step list), Key decisions, Outcomes, Figures, Stack → previous/next project nav.

## Design system
- Dark only. Tokens: `--bg #0b0c0e`, `--bg-raised #111317`, `--bg-hover #16191e`, `--line #22262d`, `--line-strong #323844`, `--text #ecebe8`, `--text-2 #a4a8b0`, `--text-3 #8a8f99`, `--accent #e8b86d` (single warm accent — no gradients, no glassmorphism beyond the header blur).
- Type: Inter Variable for text; JetBrains Mono for eyebrows, chips, metadata. H1 `clamp(2.5rem, 7vw, 5.25rem)`, tight tracking (−0.045em). Section H2 `clamp(1.75rem, 4vw, 2.5rem)`. Body 16px / 1.65.
- Layout: max width 1120px, gutter `clamp(16px, 4vw, 40px)`, sections separated by 1px hairlines, radius 14px for cards, 10px for inputs/buttons.
- Surfaces: hairline borders over shadows. Metric tiles and the skills grid use the 1px-gap-on-line-colour technique for internal dividers.
- Hero background: faint dot grid masked with a radial fade. Nothing else decorative.

## Responsive behaviour
- ≤ 860px: About and Contact collapse to one column.
- ≤ 760px: nav becomes a hamburger (44×44 target) opening a full-width opaque panel; Esc and route changes close it. Timeline and case-study sections become single column.
- No horizontal scroll at 320px. All tap targets ≥ 44px.

## Motion
- Sections/cards fade up 14px over 0.7s on first entry (IntersectionObserver, `data-visible`).
- Hover: card border/background shift, arrow nudges up-right. Buttons: colour transitions, 1px press.
- `prefers-reduced-motion: reduce` disables all transitions, smooth scrolling and reveals.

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
