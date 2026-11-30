import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, projects } from "../data/projects";
import { useMeta } from "../hooks/useMeta";
import { ArrowLeft } from "../components/Icons";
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
  <ul className="bullets" style={{ marginTop: 0 }}>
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
        <div className="container">
          <Link to="/#work" className="back-link">
            <ArrowLeft /> All work
          </Link>
          <p className="eyebrow">{project.kind}</p>
          <h1>{project.name}</h1>
          <p className="tagline">{project.tagline}</p>
          <p className="summary">{project.summary}</p>
          <dl className="case-facts">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">Links</dt>
              <dd>
                {project.links.length ? (
                  <div className="card-links">
                    {project.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} ↗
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
          <Link to={`/projects/${prev.slug}`}>
            <span className="eyebrow">← Previous</span>
            <span>{prev.name}</span>
          </Link>
        )}
        {next && (
          <Link to={`/projects/${next.slug}`}>
            <span className="eyebrow">Next →</span>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
