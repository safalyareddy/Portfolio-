import type { CSSProperties, MouseEvent } from "react";
import { site } from "../data/site";
import { projects } from "../data/projects";
import { education, experience, skills } from "../data/profile";
import { useMeta } from "../hooks/useMeta";
import { ArrowRight, ArrowUpRight } from "../components/Icons";
import { Reveal } from "../components/Reveal";
import { Pending } from "../components/Pending";
import { ContactForm } from "../components/ContactForm";
import { ResumeButton } from "../components/ResumeButton";
import { ProjectCard } from "../components/ProjectCard";
import { LeetCodeCard } from "../components/LeetCodeCard";
import { SocialLinks } from "../components/SocialLinks";

const v = (i: number) => ({ "--i": i }) as CSSProperties;

/** In-page anchor that respects reduced motion and keeps focus order sane. */
function jump(id: string) {
  return (e: MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    el.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, "", `#${id}`);
  };
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <p className="status fade-up" style={v(-4)}>
            <span className="dot" aria-hidden="true" />
            Software Engineer · Full-Stack · AI/ML · Product Builder
          </p>
          <h1 id="hero-title">
            <span className="line-mask">
              <span style={v(0)}>Safalya</span>
            </span>
            <span className="line-mask">
              <span className="serif" style={v(1)}>
                Chennuru.
              </span>
            </span>
          </h1>
          <p className="hero-lede fade-up" style={v(0)}>
            I build software products end to end — <strong>machine-learning systems</strong> and the{" "}
            <strong>full-stack products</strong> around them. Recently: satellite water segmentation in PyTorch, a
            retrieval-augmented PDF assistant, and the platform behind <strong>HashMetrik</strong>, the agency I
            co-founded.
          </p>
          <div className="hero-actions fade-up" style={v(2)}>
            <ResumeButton label="View résumé" />
            <a className="btn btn-secondary" href="#work" onClick={jump("work")}>
              Explore work <ArrowRight />
            </a>
            <a className="link-arrow" href="#contact" onClick={jump("contact")}>
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <Pending
            items={[
              "Résumé: place your PDF at public/resume.pdf — buttons switch from “request by email” to the PDF automatically.",
              !site.linkedin && "LinkedIn URL missing → src/data/site.ts (linkedin).",
              !site.leetcode.username && "LeetCode username missing → src/data/site.ts (leetcode.username).",
            ].filter(Boolean) as string[]}
          />
        </div>

        <aside className="hero-panel fade-up" style={v(4)} aria-label="At a glance">
          <header>
            <span className="mono muted">~/safalya</span>
            <span className="badge">VIT ’28</span>
          </header>
          <dl>
            <div>
              <dt>studying</dt>
              <dd>
                <span>Integrated M.Tech, Software Engineering</span>
                <span>VIT Vellore · 2023–2028</span>
              </dd>
            </div>
            <div>
              <dt>building</dt>
              <dd>
                <span>ML systems & full-stack products</span>
                <span>Python · TypeScript · React · PyTorch</span>
              </dd>
            </div>
            <div>
              <dt>interests</dt>
              <dd>
                <span>Computer vision, retrieval & LLM systems</span>
                <span>Product engineering</span>
              </dd>
            </div>
            <div>
              <dt>founded</dt>
              <dd>
                <span>HashMetrik</span>
                <span>Digital marketing agency · 13 customers</span>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

function SectionHead({ id, eyebrow, title, accent, intro }: { id: string; eyebrow: string; title: string; accent: string; intro?: string }) {
  return (
    <Reveal as="header" className="section-head">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>
          {title} <span className="serif">{accent}</span>
        </h2>
      </div>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}

function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <SectionHead
          id="work-title"
          eyebrow="Selected work"
          title="Three products,"
          accent="built end to end."
          intro="Each has a full case study — the problem, the architecture, the decisions I made, and what it measurably does."
        />
        <ol className="projects">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug} i={i}>
              <ProjectCard project={p} index={i} featured={i === 0} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title" tabIndex={-1}>
      <div className="container">
        <SectionHead id="exp-title" eyebrow="Experience" title="Where I’ve" accent="built." />
        <Reveal as="ol" className="timeline" marker={false}>
          <span className="timeline-rail" aria-hidden="true" />
          {experience.map((e, i) => (
            <Reveal as="li" key={e.org + e.role} i={i}>
              <article className="role">
                <div>
                  <h3>{e.role}</h3>
                  <p className="org">
                    {e.org}
                    {e.orgNote && <span> · {e.orgNote}</span>}
                  </p>
                </div>
                <div className="when">
                  <span className="type">{e.type}</span>
                  {e.period && <span className="period">{e.period}</span>}
                </div>
                <div className="role-body">
                  <p className="summary">{e.summary}</p>
                  {e.points.length > 0 && (
                    <ul className="bullets">
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                  {e.stack.length > 0 && (
                    <ul className="chips" aria-label="Technologies">
                      {e.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}
                  <Pending items={e.pending} />
                </div>
              </article>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section id="practice" className="section" aria-labelledby="practice-title" tabIndex={-1}>
      <div className="container">
        <SectionHead id="practice-title" eyebrow="Practice" title="Problem solving &" accent="toolkit." />
        <div className="band">
          <Reveal i={0}>
            <LeetCodeCard />
          </Reveal>
          <Reveal i={1} className="panel">
            <div className="panel-head">
              <h3>Toolkit</h3>
              <span className="mono muted">used in shipped work</span>
            </div>
            <div className="panel-body">
              <div className="toolkit">
                {skills.map((g) => (
                  <div key={g.group}>
                    <h4>{g.group}</h4>
                    <ul className="chips">
                      {g.items.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="edu">
                <strong>{education.degree}</strong>
                <span>{education.school}</span>
                <span className="mono">
                  {education.period} · {education.detail}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="contact-title">
            Let’s build something <span className="serif">worth shipping.</span>
          </h2>
          <p className="contact-copy">
            I’m interested in software and ML engineering internships and roles, and in products worth building. Email
            is the fastest way to reach me.
          </p>
          <a className="email-cta" href={`mailto:${site.email}`}>
            <span>{site.email}</span>
            <ArrowUpRight />
          </a>
          <SocialLinks />
        </Reveal>
        <Reveal i={1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  useMeta({ path: "/" });
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Practice />
      <Contact />
    </>
  );
}
