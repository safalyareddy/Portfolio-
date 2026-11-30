import { Link } from "react-router-dom";
import { site } from "../data/site";
import { projects } from "../data/projects";
import { about, education, experience, skills } from "../data/profile";
import { useMeta } from "../hooks/useMeta";
import { ArrowUpRight, Download, Mail } from "../components/Icons";
import { Reveal } from "../components/Reveal";
import { Pending } from "../components/Pending";
import { ContactForm } from "../components/ContactForm";

function ResumeButton() {
  if (site.resume) {
    return (
      <a className="btn" href={site.resume} download>
        <Download /> Résumé (PDF)
      </a>
    );
  }
  return (
    <a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent("Résumé request")}`}>
      <Mail /> Request résumé
    </a>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <p className="hero-status mono">
          <span className="dot" aria-hidden="true" />
          Integrated M.Tech, Software Engineering · VIT Vellore
        </p>
        <h1 id="hero-title">{site.name}</h1>
        <p className="hero-role">Software Engineer · Full-Stack Developer · AI/ML Engineer · Product Builder</p>
        <p className="hero-lede">
          I build software products end to end. Recently: <strong>satellite water-body segmentation</strong> in
          PyTorch, a <strong>retrieval-augmented PDF assistant</strong> with grounded citations, and the platform behind{" "}
          <strong>HashMetrik</strong>, the digital marketing agency I co-founded.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/#work">
            View selected work
          </Link>
          <ResumeButton />
          <a className="btn" href={site.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight />
          </a>
        </div>
        <Pending
          items={[
            !site.resume && "Résumé: add public/resume.pdf and set site.resume = \"/resume.pdf\" in src/data/site.ts.",
            !site.linkedin && "LinkedIn URL missing in src/data/site.ts.",
            "Confirm your preferred public name (“Safalya Chennuru”) and contact email (safalyaworkspace@gmail.com).",
          ].filter(Boolean) as string[]}
        />
        <ul className="hero-meta mono">
          <li>
            <span>Based in</span>
            <span>{site.location}</span>
          </li>
          <li>
            <span>Focus</span>
            <span>ML systems · full-stack products</span>
          </li>
          <li>
            <span>Graduating</span>
            <span>2028</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Three products, built end to end</h2>
          <p>Each one has a full case study: the problem, the architecture, the decisions, and what it measurably does.</p>
        </div>
        <ol className="project-list">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug}>
              <article className="project-card">
                <div className="project-top">
                  <div>
                    <p className="eyebrow">
                      <span className="project-index">{String(i + 1).padStart(2, "0")}</span> · {p.kind}
                    </p>
                    <h3>
                      <Link to={`/projects/${p.slug}`}>{p.name}</Link>
                    </h3>
                    <p className="tagline">{p.tagline}</p>
                  </div>
                  <ArrowUpRight className="card-arrow" />
                </div>
                {p.metrics.length > 0 && (
                  <ul className="metrics" aria-label={`${p.name} key results`}>
                    {p.metrics.slice(0, 3).map((m) => (
                      <li key={m.label}>
                        <span className="metric-value">{m.value}</span>
                        <span className="metric-label">{m.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="chips" aria-label="Technologies">
                  {p.stack.slice(0, 7).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.links.length > 0 && (
                  <div className="card-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title" tabIndex={-1}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Experience</p>
          <h2 id="exp-title">Where I’ve built</h2>
        </div>
        <ol className="timeline">
          {experience.map((e) => (
            <Reveal as="li" key={e.org + e.role}>
              <div className="timeline-meta mono">
                <span>{e.type}</span>
                {e.period && <span className="muted">{e.period}</span>}
              </div>
              <div>
                <h3>{e.role}</h3>
                <p className="org">
                  {e.org}
                  {e.orgNote && <span className="muted"> · {e.orgNote}</span>}
                </p>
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
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Toolkit</p>
          <h2 id="skills-title">Technical skills</h2>
          <p>Grouped by where I use them. Everything here appears in a project or role on this site or in my GitHub.</p>
        </div>
        <Reveal className="skills-grid">
          {skills.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title" tabIndex={-1}>
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">About</p>
          <h2 id="about-title">Engineer first, builder by habit</h2>
        </div>
        <div className="about-grid">
          <Reveal className="prose">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="side-card">
            <div className="side-block">
              <p className="eyebrow">Education</p>
              <h3 className="degree" style={{ marginTop: 12 }}>
                {education.degree}
              </h3>
              <p className="muted">{education.school}</p>
              <p className="mono muted" style={{ marginTop: 10 }}>
                {education.period} · {education.detail}
              </p>
            </div>
            <div className="side-block">
              <p className="eyebrow">What I focus on</p>
              <ul className="bullets">
                {about.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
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
        <div className="contact-intro">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" style={{ marginTop: 12 }}>
            Let’s build something.
          </h2>
          <p>
            I’m interested in software engineering and ML engineering internships and roles, and in products worth
            building. The fastest way to reach me is email.
          </p>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${site.email}`}>
                <span>Email</span>
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <span>github.com/safalyareddy ↗</span>
              </a>
            </li>
            <li>
              <a href={site.huggingface} target="_blank" rel="noreferrer">
                <span>Hugging Face</span>
                <span>huggingface.co/safalya06 ↗</span>
              </a>
            </li>
            {site.linkedin && (
              <li>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  <span>LinkedIn</span>
                  <span>Profile ↗</span>
                </a>
              </li>
            )}
          </ul>
        </div>
        <ContactForm />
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
      <ExperienceSection />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
