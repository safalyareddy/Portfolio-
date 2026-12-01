# Safalya Chennuru — Portfolio

Personal engineering portfolio: selected work, experience, skills and contact.
Built with **React 19, TypeScript and Vite**, deployed as a static site on **Cloudflare Pages**.

- Production URL (once deployed): https://safalya.pages.dev
- Content strategy and verification notes: [`docs/PORTFOLIO_STRATEGY.md`](docs/PORTFOLIO_STRATEGY.md)
- Build brief for AI coding tools: [`docs/ANTIGRAVITY_PROMPT.md`](docs/ANTIGRAVITY_PROMPT.md)

## Stack

| Concern | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite |
| Routing | React Router (`/`, `/projects/:slug`, 404) |
| Styling | Hand-written CSS with design tokens (`src/styles/global.css`) |
| Fonts | Instrument Serif (display), Manrope (text), IBM Plex Mono (metadata) — self-hosted via Fontsource |
| Hosting | Cloudflare Pages (free `*.pages.dev` subdomain) |

No UI framework, no analytics, no trackers.

## Project structure

```
src/
  data/          ← all site content lives here
    site.ts      name, links, résumé, SEO defaults
    selected.ts  the three homepage project entries (GeoVision AI, ByteVault, AskPDF)
    projects.ts  case-study content (GeoVision AI, AskPDF)
    profile.ts   intro, experience, skills, leadership, certifications, education
  components/    Layout (header, mobile menu, colophon), Diagrams (architecture,
                 evidence strip, citation specimen), LeetCodeCard, SocialLinks,
                 ResumeButton, ContactForm, Reveal/Line, Pending, Icons
  pages/         Home, ProjectPage, NotFound
  hooks/         useMeta, useReveal, useActiveSection, useResume
  styles/        global.css (tokens + all component styles)
public/          favicon, OG image, robots.txt, sitemap.xml, _headers, project figures
docs/            content strategy + implementation brief
```

### Editing content

All copy is in `src/data/`. Fields set to `null` are hidden or shown as a non-clickable "coming soon" state:

- **Résumé:** put the PDF at `public/resume.pdf`. Nothing else to change: the site detects it and every Résumé button opens it.
- **Profiles:** LinkedIn, LeetCode and CodeChef URLs live in `src/data/site.ts` (taken from the résumé's hyperlinks).

Each project/experience entry may carry a `pending` list — notes about unconfirmed details.
They render as dashed "To confirm · dev only" boxes in `npm run dev` and are **never rendered in production**.

## Development

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally at http://localhost:4173
```

## Contact form

With no configuration the form validates input and opens the visitor's email client with the message pre-filled — no backend and nothing stored.

To send submissions directly instead, create a free form endpoint that accepts JSON POSTs (for example Formspree or Web3Forms), then set it as an environment variable:

```bash
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-id
```

Locally that goes in `.env` (git-ignored); on Cloudflare Pages add it under **Settings → Variables and Secrets** and redeploy. A hidden honeypot field filters basic spam bots.

## Deployment (Cloudflare Pages)

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Authorise GitHub and select `safalyareddy/Portfolio-`.
3. Project name: **`safalya`** (this determines the `safalya.pages.dev` subdomain).
4. Build settings:
   - Production branch: `main`
   - Framework preset: `React (Vite)` (or none)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable (recommended): `NODE_VERSION` = `22`
5. Save and deploy. Every push to `main` redeploys; other branches get preview URLs.

Client-side routes (`/projects/...`) work because Cloudflare Pages serves `index.html` for unknown paths when the build has no top-level `404.html`. Security and caching headers are set in `public/_headers`.

## License

Code: MIT. Written content, figures and project descriptions © Safalya Chennuru.
