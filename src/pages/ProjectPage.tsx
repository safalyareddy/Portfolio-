import type { CSSProperties, ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, projects, type Project } from "../data/projects";
import { useMeta } from "../hooks/useMeta";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "../components/Icons";
import { Pending } from "../components/Pending";
import { Line, Reveal } from "../components/Reveal";
import { CitationSpecimen, Delta, EvidenceStrip, GeoDiagram, RagDiagram } from "../components/Diagrams";
import NotFound from "./NotFound";

function Section({ n, title, children, id }: { n: string; title: string; children: ReactNode; id: string }) {
  return (
    <section className="cs-section grid" aria-labelledby={id}>
      <Reveal className="c-margin">
        <span className="label">{n}</span>
        <h2 id={id}>{title}</h2>
      </Reveal>
      <Reveal className="c-body" i={1}>
        {children}
      </Reveal>
    </section>
  );
}

const Ticks = ({ items }: { items: string[] }) => (
  <ul className="ticks">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

function Architecture({ p }: { p: Project }) {
  return p.slug === "geovision-ai" ? <GeoDiagram /> : <RagDiagram />;
}

function Evidence({ p }: { p: Project }) {
  if (p.slug === "geovision-ai") {
    const cm = p.figures?.find((f) => f.src.includes("confusion"));
    return (
      <div style={{ display: "grid", gap: "var(--s-8)" }}>
        <EvidenceStrip />
        {cm && (
          <figure className="figure">
            <Reveal className="frame" mode="clip">
              <img src={cm.src} alt={cm.alt} width={cm.width} height={cm.height} loading="lazy" decoding="async" />
            </Reveal>
            <figcaption>
              <span className="mono">fig. 2</span>
              <span>{cm.caption}</span>
            </figcaption>
          </figure>
        )}
      </div>
    );
  }
  return (
    <div className="cols-2">
      <div>
        <span className="sub label">Recall@5 on the repository’s benchmark</span>
        <Delta label="Recall@5" before={57.1} after={100} />
        <p className="mono faint" style={{ marginTop: "var(--s-4)" }}>
          Ground truth built from two project reports — a regression check, not a general claim.
        </p>
      </div>
      <div>
        <span className="sub label">What a citation looks like</span>
        <CitationSpecimen />
      </div>
    </div>
  );
}

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  useMeta({ title: project?.name ?? "Not found", description: project?.summary, path: `/projects/${slug}` });
  if (!project) return <NotFound />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const p = project;

  return (
    <article>
      <header className="cs-hero wrap">
        <div className="cs-bar mono fade-in" style={{ "--d": "40ms" } as CSSProperties}>
          <Link to="/#work" className="alink dim">
            <ArrowLeft />
            <span>Index</span>
          </Link>
          <span className="label">
            Case study {String(idx + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
        <h1 className="cs-title">
          <Line className="ln-load">
            {p.name}
            <span className="stop">.</span>
          </Line>
        </h1>
        <div className="grid cs-intro fade-in" style={{ "--d": "400ms" } as CSSProperties}>
          <p className="c-margin kind label">{p.kind}</p>
          <div className="c-body" style={{ display: "grid", gap: "var(--s-4)" }}>
            <p className="lede">{p.tagline}</p>
            <p className="summary">{p.summary}</p>
          </div>
        </div>
        <dl className="grid cs-facts fade-in" style={{ "--d": "500ms" } as CSSProperties}>
            <div className="c-margin">
              <dt className="label">Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div className="c-main">
              <dt className="label">Built with</dt>
              <dd>{p.stack.slice(0, 6).join(", ")}</dd>
            </div>
            <div className="c-aside">
              <dt className="label">Links</dt>
              <dd className="links">
                {p.links.length ? (
                  p.links.map((l) => (
                    <a key={l.href} className="alink" href={l.href} target="_blank" rel="noreferrer">
                      <span>{l.label}</span>
                      <ArrowUpRight />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))
                ) : (
                  <span>Private repository</span>
                )}
              </dd>
            </div>
        </dl>
        <Pending items={p.pending} />
      </header>

      <div className="wrap">
        <Section n="1" title="Context" id="s-context">
          <div className="prose">
            {p.problem.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Section>

        <Section n="2" title="My contribution" id="s-contrib">
          <div className="cols-2">
            <div>
              <span className="sub label">What I built</span>
              <Ticks items={p.built} />
            </div>
            <div>
              <span className="sub label">What I owned</span>
              <Ticks items={p.contribution} />
            </div>
          </div>
        </Section>

        <Section n="3" title="Architecture" id="s-arch">
          <Architecture p={p} />
        </Section>

        <Section n="4" title="Decisions" id="s-decisions">
          <ol className="decisions">
            {p.decisions.map((d) => (
              <li key={d.title}>
                <div>
                  <strong>{d.title}</strong>
                  <p>{d.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section n="5" title="Evidence" id="s-evidence">
          <Evidence p={p} />
        </Section>

        <Section n="6" title="Results" id="s-results">
          {p.metrics.length > 0 && (
            <dl className="ledger" style={{ marginBottom: "var(--s-6)" }}>
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.value}</dt>
                  <dd>{m.label}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.metricsNote && <p className="ledger-note" style={{ marginBottom: "var(--s-6)" }}>{p.metricsNote}</p>}
          <Ticks items={p.outcomes} />
        </Section>

        <Section n="7" title="Limitations" id="s-limits">
          <Ticks items={p.limitations} />
        </Section>

        <Section n="8" title="Stack" id="s-stack">
          <ul className="cs-stack">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Section>
      </div>

      <nav className="cs-end" aria-label="Next case study">
        <div className="wrap">
          <Link to={`/projects/${next.slug}`} className="next-link">
            <span className="label">Next — case study {String(projects.indexOf(next) + 1).padStart(2, "0")}</span>
            <span className="t">
              {next.name}
              <ArrowRight />
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
