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
**Header:** brand (italic serif "S" mark + name). Nav order: **Résumé** (primary pink button, first) · Experience · Contact. A pink underline slides under the section in view (`useActiveSection`). No Work, Skills or About nav items.

**Home:** Hero → Selected work (#work) → Experience (#experience) → Practice (#practice: LeetCode card + toolkit + education) → Contact (#contact) → Footer.
- Hero: role pill; H1 "Safalya / *Chennuru.*" (second line in Instrument Serif italic, pink) with a masked line-up reveal; lede; actions: View résumé (primary), Explore work (secondary), Get in touch (text link with arrow). Right column: "~/safalya" at-a-glance panel (studying, building, interests, founded).
- Work: featured first card spans the full width (pipeline schematic + real prediction image); the other two sit side by side. Each card has a pipeline visual drawn from the project's real `architecture` steps, kind, index, title, tagline, 2–3 real metrics, stack chips, "Read case study →", and external links. The whole card links to the case study.
- Experience: vertical timeline. A pink rail draws in on scroll, nodes fill on hover, and each role card shows a type badge and period.
- Practice: `LeetCodeCard` (configured from `site.leetcode`; shows "—" and a "Profile integration coming soon" overlay on an empty heatmap until real data exists) + Toolkit panel + education.
- Contact: large heading with serif accent, the email as a primary link, `SocialLinks` (null hrefs render as non-clickable "Coming soon"), and the existing form.

**Case study (`/projects/:slug`):** same hero treatment, then Results, Problem, What I built, My contribution, Architecture, Key decisions, Outcomes, Figures and Stack, with previous/next cards at the end.

## Design system
- One signature accent: pink `--pink #f28ab2` (hover `--pink-hi #f7a6c6`, text-on-pink `--pink-ink #1d0a13`). Never introduce a second accent colour.
- Neutrals: `--bg #0d0b10`, `--bg-2 #151119`, `--card #1b1620`, `--card-hover #211a27`; text `#f7f3f6` / `#aaa1ad` / `#8e8592`; lines are translucent warm white (8% / 14% / 22%).
- Type: Inter Variable (UI/body), Instrument Serif italic (accent words only, always pink), JetBrains Mono (eyebrows, chips, metadata). All self-hosted via Fontsource.
- Spacing: 4px scale `--s-1`…`--s-10`. Radii: 8 / 12 / 18px. Max width 1160px.
- Buttons: `.btn-primary` (pink fill, glow on hover), `.btn-secondary` (hairline, pink tint on hover), `.link-arrow` (underline grows, arrow nudges), `.icon-btn`. Every button has hover (−1px lift), active (scale .98), focus-visible (2px pink outline) and disabled states.

## Motion system (all in CSS custom properties)
- Durations: `--dur-1` 140ms (press), `--dur-2` 240ms (hover), `--dur-3` 420ms (menus, indicators, card lift), `--dur-4` 760ms (entrances).
- Easing: `--ease-out cubic-bezier(.22,1,.36,1)` by default; `--ease-in-out` for things that travel and stop (menu clip, timeline rail).
- Stagger: `--stagger` 70ms via `--i` on siblings. Entrance travel: `--rise` 18px.
- Scroll reveals use one shared IntersectionObserver (`useReveal`). Content is hidden only when `html.js` is set, so nothing is lost without JS.
- `prefers-reduced-motion`: all movement removed, all state changes kept.
- Do not add parallax, cursor effects, looping animations or scroll hijacking. The only repeating animation is the status dot's ping, which runs twice and stops.

## Responsive behaviour
- ≤ 860px: About and Contact collapse to one column.
- ≤ 760px: the header keeps a compact Résumé button next to a two-line hamburger (44×44) that opens a full-screen menu with staggered items. The menu locks body scroll, and Esc, link taps and route changes close it. Timeline and case-study sections become single column.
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
