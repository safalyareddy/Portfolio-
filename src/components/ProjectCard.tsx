import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { ArrowRight, ArrowUpRight } from "./Icons";

/** Schematic of the project's real pipeline, drawn from its architecture steps. */
function ProjectVisual({ project, featured }: { project: Project; featured: boolean }) {
  const image = featured ? project.figures?.[0] : undefined;
  return (
    <div className={`project-visual${image ? " has-image" : ""}`} aria-hidden="true">
      <ol className="pipeline">
        {project.architecture.map((s, i) => (
          <li key={s.title} className="pipeline-node" style={{ "--i": i } as CSSProperties}>
            <span className="n">{i + 1}</span>
            {s.title}
          </li>
        ))}
      </ol>
      {image && <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" />}
    </div>
  );
}

export function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const stats = project.metrics.slice(0, featured ? 3 : 2);
  return (
    <article className="project">
      <ProjectVisual project={project} featured={featured} />
      <div className="project-body">
        <div className="project-meta">
          <span className="eyebrow plain">{project.kind}</span>
          <span className="idx">{String(index + 1).padStart(2, "0")} / 03</span>
        </div>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>
        <p className="tagline">{project.tagline}</p>
        {stats.length > 0 && (
          <div className="project-stats">
            {stats.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
        <ul className="chips" aria-label="Technologies">
          {project.stack.slice(0, featured ? 7 : 5).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="project-foot">
          <span className="cta" aria-hidden="true">
            Read case study <ArrowRight />
          </span>
          {project.links.length > 0 && (
            <div className="ext">
              {project.links.map((l) => (
                <a key={l.href} className="link-arrow muted" href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                  <ArrowUpRight />
                  <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
