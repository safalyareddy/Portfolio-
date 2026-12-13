import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { codechefUrl, leetcodeUrl, site } from "../data/site";
import { selected, type Selected } from "../data/selected";
import { certifications, education, experience, intro, leadership, skills } from "../data/profile";
import { useMeta } from "../hooks/useMeta";
import { useResume } from "../hooks/useResume";
import { ArrowRight, ArrowUpRight } from "../components/Icons";
import { Line, Reveal } from "../components/Reveal";
import { Pending } from "../components/Pending";
import { ContactForm } from "../components/ContactForm";
import { SocialLinks } from "../components/SocialLinks";
import { EmailRow } from "../components/EmailRow";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* Section head: label in the margin, serif title on the body line. */
function SectionHead({ n, label, id, children }: { n: string; label: string; id: string; children: ReactNode }) {
  return (
    <div className="grid section-head">
      <Reveal className="c-margin sec-label">
        <b>{n}</b> — {label}
      </Reveal>
      <Reveal as="h2" mode="type" className="c-body section-title" id={id}>
        <Line>{children}</Line>
      </Reveal>
    </div>
  );
}

/** Name set letter by letter; words stay unbroken. */
function Letters({ text }: { text: string }) {
  let c = 0;
  return (
    <span aria-hidden="true">
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="word">
          {[...word].map((ch) => (
            <span key={c} className="ch" style={{ "--c": c++ } as CSSProperties}>
              {ch}
            </span>
          ))}
          {wi < text.split(" ").length - 1 && <span className="ch sp"> </span>}
        </span>
      ))}
    </span>
  );
}

/* 1 · Profile ------------------------------------------------------------- */
function Profile() {
  const resume = useResume();
  const resumeOk = resume.status === "available";
  return (
    <header className="profile wrap" aria-labelledby="name" data-spot>
      <div className="profile-center">
        <p className="label fade-in" style={delay(60)}>
          {site.location}
        </p>
        <h1 id="name" className="name" aria-label="Safalya Chennuru">
          <Letters text="Safalya Chennuru" />
        </h1>
        <p className="roles fade-in" style={delay(420)}>
          <span>Software Engineer</span>
          <span>Full-Stack Developer</span>
          <span>AI/ML</span>
        </p>
        <p className="intro fade-in" style={delay(520)}>
          {intro} <span className="note">I also co-founded HashMetrik, where I lead the technical side.</span>
        </p>
        <ul className="hero-links fade-in" style={delay(640)}>
          <li>
            <a className="alink" href={site.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <ArrowUpRight />
            </a>
          </li>
          {site.linkedin && (
            <li>
              <a className="alink" href={site.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <ArrowUpRight />
              </a>
            </li>
          )}
          <li>
            <a className="alink" href={`mailto:${site.email}`}>
              <span>Email</span>
              <ArrowUpRight />
            </a>
          </li>
          <li>
            <a className="alink" href={resume.href} {...(resumeOk ? { target: "_blank", rel: "noopener" } : {})}>
              <span>{resumeOk ? "Résumé" : "Résumé (request)"}</span>
              <ArrowUpRight />
            </a>
          </li>
        </ul>
        <dl className="edu-line fade-in" style={delay(740)}>
          <div>
            <dt className="label">Education</dt>
            <dd>
              {education.degree} · {education.school} · {education.period}
            </dd>
          </div>
          <div>
            <dt className="label">CGPA</dt>
            <dd>{education.detail.replace(/^CGPA\s*/, "")}</dd>
          </div>
        </dl>
      </div>
      <Pending items={["Résumé: public/resume.pdf is a temporary version (phone number removed). Replace it with your updated résumé when ready."]} />
    </header>
  );
}

/* 2 · Experience ---------------------------------------------------------- */
function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead n="01" label="Experience" id="exp-title">
          Where I’ve <span className="it">contributed</span>
        </SectionHead>
        <Reveal as="ol" mode="observe" className="xp">
          <span className="xp-rail" aria-hidden="true" />
          {experience.map((e, i) => (
            <Reveal as="li" key={e.org} className="xp-item grid" i={i}>
              <div className="xp-when">
                {e.period && <span className="xp-period">{e.period}</span>}
                <span className="xp-type">{e.type}</span>
              </div>
              <article className="xp-card" aria-label={`${e.role}, ${e.org}`} data-spot>
                <header className="xp-head">
                  <div className="xp-head-text">
                    <h3 className="xp-role">{e.role}</h3>
                    <p className="xp-org">
                      {e.org}
                      {e.orgNote && <span>{e.orgNote}</span>}
                    </p>
                  </div>
                  {e.link && (
                    <a className="btn btn-sm xp-link" href={e.link.href} target="_blank" rel="noreferrer">
                      {e.link.label}
                      <ArrowUpRight />
                      <span className="sr-only"> for {e.org} (opens in a new tab)</span>
                    </a>
                  )}
                </header>
                <p className="xp-summary">{e.summary}</p>
                {e.points.length > 0 && (
                  <ul className="xp-points">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {e.stack.length > 0 && (
                  <ul className="tags" aria-label="Technologies">
                    {e.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                <Pending items={e.pending} />
              </article>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* 3 · Selected projects --------------------------------------------------- */
function Evidence({ p }: { p: Selected }) {
  const ev = p.evidence;
  return (
    <div className="evidence" data-spot>
      <span className="label evidence-title">{ev.title}</span>
      {p.slug === "geovision-ai" && (
        <>
          <div
            className="mini-strip"
            role="img"
            aria-label="Held-out test tile: RGB input, ground-truth water mask, predicted mask and error map"
          >
            {["0%", "33.333%", "66.667%", "100%"].map((pos, i) => (
              <Reveal key={pos} className="tile" mode="clip" i={i}>
                <span
                  className="panel-img"
                  style={{ "--src": "url(/projects/geovision/prediction_overlay_sample.png)", "--pos": pos } as CSSProperties}
                />
              </Reveal>
            ))}
          </div>
          <p className="mini-caption">tile · ground truth · prediction · error map</p>
        </>
      )}
      {ev.kind === "metrics" && (
        <dl className="ev-metrics">
          {ev.rows.map((r) => (
            <div key={r.label}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
      )}
      {ev.kind === "repair" && (
        <table className="ev-table">
          <thead>
            <tr>
              <th scope="col">Run</th>
              <th scope="col">Stop → offline</th>
              <th scope="col">Offline → repaired</th>
            </tr>
          </thead>
          <tbody>
            {ev.rows.map((r) => (
              <tr key={r.run}>
                <td>{r.run}</td>
                <td>{r.detect}</td>
                <td>{r.repair}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {ev.kind === "delta" && (
        <Reveal className="delta" aria-label={`Recall@5 ${ev.before}% before, ${ev.after}% after hybrid reranking`}>
          <div className="delta-row">
            <span>Dense only</span>
            <span className="bar">
              <i style={{ "--v": `${ev.before}%` } as CSSProperties} />
            </span>
            <b>{ev.before}%</b>
          </div>
          <div className="delta-row after">
            <span>Hybrid rerank</span>
            <span className="bar">
              <i style={{ "--v": `${ev.after}%` } as CSSProperties} />
            </span>
            <b>{ev.after}%</b>
          </div>
          <p className="mono faint delta-extra">{ev.extra}</p>
        </Reveal>
      )}
      <p className="evidence-note">{ev.note}</p>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="proj-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead n="02" label="Selected projects" id="proj-title">
          What I’ve <span className="it">built</span>
        </SectionHead>
        <ol className="projects">
          {selected.map((p, i) => (
            <Reveal as="li" key={p.slug} className="project grid" i={i}>
              <div className="c-margin p-index">
                <span className="p-num" aria-hidden="true">
                  {p.n}
                </span>
                <span className="label">{p.kind}</span>
              </div>
              <div className="c-main p-main">
                <h3 className="p-name">{p.caseStudy ? <Link to={p.caseStudy}>{p.name}</Link> : p.name}</h3>
                <p className="p-line">{p.line}</p>
                <ul className="ticks">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="p-stack" aria-label="Technologies">
                  {p.stack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </p>
                <div className="p-links">
                  {p.links
                    .filter((l) => l.live)
                    .map((l) => (
                      <a key={l.href} className="btn btn-sm live-btn" href={l.href} target="_blank" rel="noreferrer">
                        <span className="live-dot" aria-hidden="true" />
                        {l.label}
                        <ArrowUpRight />
                        <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                      </a>
                    ))}
                  {p.caseStudy && (
                    <Link className="alink" to={p.caseStudy}>
                      <span>Case study</span>
                      <ArrowRight />
                    </Link>
                  )}
                  {p.links
                    .filter((l) => !l.live)
                    .map((l) => (
                      <a key={l.href} className="alink soft" href={l.href} target="_blank" rel="noreferrer">
                        <span>{l.label}</span>
                        <ArrowUpRight />
                        <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                      </a>
                    ))}
                </div>
              </div>
              <div className="c-aside">
                <Evidence p={p} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 4 · Technical skills & coding profiles ---------------------------------- */
function Skills() {
  const profiles = [
    site.leetcode.username && { name: "LeetCode", handle: site.leetcode.username, href: leetcodeUrl(site.leetcode.username) },
    site.codechef && { name: "CodeChef", handle: site.codechef, href: codechefUrl(site.codechef) },
  ].filter(Boolean) as { name: string; handle: string; href: string }[];
  return (
    <section id="skills" className="section" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead n="03" label="Technical skills" id="skills-title">
          What I <span className="it">work with</span>
        </SectionHead>
        <div className="skillmap">
          {skills.map((g, i) => (
            <Reveal key={g.group} className="skill-row grid" i={i}>
              <h3 className="c-margin skill-name">{g.group}</h3>
              <ul className="c-body skill-items">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        {profiles.length > 0 && (
          <Reveal className="grid profiles">
            <h3 className="c-margin skill-name">Coding profiles</h3>
            <div className="c-body profile-cards">
              {profiles.map((p) => (
                <a key={p.name} className="pcard" href={p.href} target="_blank" rel="noreferrer" data-spot>
                  <strong>{p.name}</strong>
                  <span className="handle">@{p.handle}</span>
                  <ArrowUpRight />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* 5 · Leadership & certifications ----------------------------------------- */
function Leadership() {
  return (
    <section id="leadership" className="section" aria-labelledby="lead-title" tabIndex={-1}>
      <div className="wrap">
        <SectionHead n="04" label="Leadership & certifications" id="lead-title">
          Beyond the <span className="it">code</span>
        </SectionHead>
        <div className="grid">
          <Reveal className="c-main">
            <span className="label col-label">Leadership</span>
            <ul className="lead-list">
              {leadership.map((l) => (
                <li key={l.org}>
                  <div className="lead-top">
                    <span className="lead-role">{l.role}</span>
                    <span className="mono faint">{l.period}</span>
                  </div>
                  <span className="lead-org">{l.org}</span>
                  <p className="lead-note">{l.note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="c-aside" i={1}>
            <span className="label col-label">Certifications</span>
            <ul className="cert-list">
              {certifications.map((c) => (
                <li key={c.name}>
                  <span className="lead-org">{c.issuer}</span>
                  <span className="cert-name">{c.name}</span>
                  <Pending items={c.pending} />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Pending items={["Riviera ’26 shows “2026”: your résumé says “Jan 2026 – Present”. Confirm the end date."]} />
      </div>
    </section>
  );
}

/* 6 · Contact --------------------------------------------------------------- */
function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="wrap grid">
        <Reveal className="c-margin sec-label">
          <b>05</b> — Contact
        </Reveal>
        <Reveal className="c-main">
          <h2 id="contact-title" className="section-title">
            Let’s talk
          </h2>
          <p className="contact-copy">Open to software and ML engineering internships and roles. Email is the fastest way to reach me.</p>
          <EmailRow />
          <SocialLinks />
        </Reveal>
        <Reveal className="c-aside" i={1}>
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
      <Profile />
      <Experience />
      <Projects />
      <Skills />
      <Leadership />
      <Contact />
    </>
  );
}
