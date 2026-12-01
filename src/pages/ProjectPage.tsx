import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, projects } from "../data/projects";
import { useMeta } from "../hooks/useMeta";
import { ArrowLeft, ArrowUpRight } from "../components/Icons";
import { Pending } from "../components/Pending";
import { Reveal } from "../components/Reveal";
import NotFound from "./NotFound";

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="case-section">
      <h2>{title}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="bullets">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

export default function ProjectPage() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  useMeta({
    title: project?.name ?? "Not found",
    description: project?.summary,
    path: `/projects/${slug}`,
  });
  if (!project) return <NotFound />;

  const idx = projects.indexOf(project);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  return (
    <article>
      <header className="case-hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container">
          <Link to="/#work" className="link-arrow back muted">
            <ArrowLeft /> All work
          </Link>
          <p className="eyebrow fade-up" style={{ animationDelay: "60ms" }}>
            {project.kind}
          </p>
          <h1>
            <span className="line-mask">
              <span>{project.name}</span>
            </span>
          </h1>
          <p className="tagline fade-up" style={{ animationDelay: "260ms" }}>
            {project.tagline}
          </p>
          <p className="summary fade-up" style={{ animationDelay: "340ms" }}>
            {project.summary}
          </p>
          <dl className="case-facts">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">Links</dt>
              <dd>
                {project.links.length ? (
                  <div className="ext">
                    {project.links.map((l) => (
                      <a key={l.href} className="link-arrow" href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <ArrowUpRight />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="muted">Private repository · live site link coming soon</span>
                )}
              </dd>
            </div>
          </dl>
          <Pending items={project.pending} />
        </div>
      </header>

      <div className="container case-body">
        {project.metrics.length > 0 && (
          <CaseSection title="Results">
            <ul className="metrics">
              {project.metrics.map((m) => (
                <li key={m.label}>
                  <span className="metric-value">{m.value}</span>
                  <span className="metric-label">{m.label}</span>
                </li>
              ))}
            </ul>
            {project.metricsNote && <p className="metrics-note">{project.metricsNote}</p>}
          </CaseSection>
        )}

        <CaseSection title="Problem">
          <div className="prose">
            {project.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </CaseSection>

        <CaseSection title="What I built">
          <Bullets items={project.built} />
        </CaseSection>

        <CaseSection title="My contribution">
          <Bullets items={project.contribution} />
        </CaseSection>

        <CaseSection title="Architecture">
          <ol className="arch-flow" aria-label="Pipeline overview">
            {project.architecture.map((s) => (
              <li key={s.title}>
                <span>{s.title}</span>
              </li>
            ))}
          </ol>
          <ol className="steps">
            {project.architecture.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <p>{s.detail}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection title="Key decisions">
          <ul className="steps">
            {project.decisions.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <p>{s.detail}</p>
              </li>
            ))}
          </ul>
        </CaseSection>

        <CaseSection title="Outcomes">
          <Bullets items={project.outcomes} />
        </CaseSection>

        {project.figures && project.figures.length > 0 && (
          <CaseSection title="Figures">
            <div className="figures">
              {project.figures.map((f) => (
                <figure key={f.src}>
                  <div className="frame">
                    <img src={f.src} alt={f.alt} width={f.width} height={f.height} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </div>
          </CaseSection>
        )}

        <CaseSection title="Stack">
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </CaseSection>
      </div>

      <nav className="container case-nav" aria-label="More projects">
        {prev && (
          <Link to={`/projects/${prev.slug}`} className="prev">
            <span className="eyebrow plain">← Previous</span>
            <strong>{prev.name}</strong>
          </Link>
        )}
        {next && (
          <Link to={`/projects/${next.slug}`} className="next">
            <span className="eyebrow plain">Next →</span>
            <strong>{next.name}</strong>
          </Link>
        )}
      </nav>
    </article>
  );
}
