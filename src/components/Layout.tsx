import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { nav, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { useResume } from "../hooks/useResume";
import { ResumeButton } from "./ResumeButton";

const sectionIds = nav.map((n) => n.id);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
  return true;
}

function MobileResumeLink() {
  const resume = useResume();
  const available = resume.status === "available";
  return (
    <a
      className="mobile-link is-resume"
      href={resume.href}
      {...(available ? { target: "_blank", rel: "noopener" } : {})}
    >
      Résumé
      <span className="mono">{available ? "PDF ↗" : "Request ↗"}</span>
    </a>
  );
}

function Header() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds, onHome);

  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<CSSProperties>({});

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.dataset.menuOpen = String(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 761px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Position the sliding underline under the active link.
  const measure = useCallback(() => {
    const list = listRef.current;
    const link = active ? list?.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
    if (!list || !link) {
      setIndicator((s) => ({ ...s, "--o": 0 }) as CSSProperties);
      return;
    }
    setIndicator({
      "--x": `${link.offsetLeft + 14}px`,
      "--w": `${link.offsetWidth - 28}px`,
      "--o": 1,
    } as CSSProperties);
  }, [active]);

  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const onNav = (id: string) => (e: MouseEvent) => {
    if (!onHome) return; // let the router navigate to /#id
    e.preventDefault();
    // Release the mobile menu's scroll lock before scrolling, or the scroll is ignored.
    document.body.dataset.menuOpen = "false";
    setOpen(false);
    if (scrollToId(id)) window.history.replaceState(window.history.state, "", `#${id}`);
  };

  return (
    <header className="site-header" data-scrolled={scrolled || !onHome} data-menu={open}>
      <div className="container">
        <Link to="/" className="brand" aria-label={`${site.name} — home`}>
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>{site.name}</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <ResumeButton size="sm" className="btn-resume" />
          <div className="nav-links-wrap" ref={listRef}>
            <ul className="nav-links">
              {nav.map((n) => (
                <li key={n.id}>
                  <Link
                    to={`/#${n.id}`}
                    className="nav-link"
                    data-id={n.id}
                    aria-current={active === n.id ? "true" : undefined}
                    onClick={onNav(n.id)}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="nav-indicator" style={indicator} aria-hidden="true" />
          </div>
        </nav>

        <ResumeButton size="sm" className="resume-mobile" />
        <button
          className="icon-btn menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="burger" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" data-open={open} aria-hidden={!open} inert={!open || undefined}>
        <nav aria-label="Mobile">
          <ul>
            <li style={{ "--i": 0 } as CSSProperties}>
              <MobileResumeLink />
            </li>
            {nav.map((n, i) => (
              <li key={n.id} style={{ "--i": i + 1 } as CSSProperties}>
                <Link
                  to={`/#${n.id}`}
                  className="mobile-link"
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={onNav(n.id)}
                >
                  {n.label}
                  <span className="mono">0{i + 2}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <a className="btn btn-secondary" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {site.name} · Built with React, TypeScript & Vite
        </p>
        <ul>
          <li>
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          {site.linkedin && (
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
          <li>
            <a href={`mailto:${site.email}`}>Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

/** Scrolls to #hash targets after navigation, or to the top on route change. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ block: "start" });
          el.focus({ preventScroll: true });
        }
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <div className="page" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
