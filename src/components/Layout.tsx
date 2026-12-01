import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { nav, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { useResume } from "../hooks/useResume";
import { useAmbientMotion } from "../hooks/useAmbientMotion";
import { ResumeButton } from "./ResumeButton";

const sectionIds = nav.map((n) => n.id);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
  window.history.replaceState(window.history.state, "", `#${id}`);
  return true;
}

function MobileResume() {
  const r = useResume();
  const ok = r.status === "available";
  return (
    <a className="dim" href={r.href} {...(ok ? { target: "_blank", rel: "noopener" } : {})}>
      Résumé {ok ? "(PDF) ↗" : "— request by email ↗"}
    </a>
  );
}

function Header() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const active = useActiveSection(sectionIds, onHome);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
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

  const onNav = (id: string) => (e: MouseEvent) => {
    if (!onHome) return; // router navigates to /#id; ScrollManager scrolls
    e.preventDefault();
    if (!open) {
      scrollToId(id);
      return;
    }
    // From the mobile menu: release the scroll lock and let the menu close
    // (inert/visibility changes can cancel a smooth scroll started mid-update).
    document.body.dataset.menuOpen = "false";
    setOpen(false);
    window.setTimeout(() => scrollToId(id), 60);
  };

  return (
    <header className="site-header" data-solid={solid || open}>
      <div className="wrap">
        <Link to="/" className="brand" aria-label={`${site.name} — home`}>
          Safalya <span className="it">Chennuru</span>
          <span className="stop">.</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <ul className="nav-list">
            {nav.map((n) => (
              <li key={n.id}>
                <Link
                  to={`/#${n.id}`}
                  className="nav-link"
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={onNav(n.id)}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <ResumeButton size="sm" />
        </nav>

        <ResumeButton size="sm" className="resume-mobile" />
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <span className="progress" aria-hidden="true" />
      <div id="mobile-menu" className="mobile-menu" data-open={open} aria-hidden={!open} inert={!open || undefined}>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((n, i) => (
              <li key={n.id} style={{ "--i": i + 1 } as CSSProperties}>
                <Link
                  to={`/#${n.id}`}
                  className="mobile-link"
                  style={{ "--i": i + 1 } as CSSProperties}
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={onNav(n.id)}
                >
                  {n.label}
                  <span className="mono">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot mono">
          <MobileResume />
          <a href={`mailto:${site.email}`} className="dim">
            {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="wrap">
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Safalya Chennuru</span>
        <span>{site.location}</span>
      </div>
    </footer>
  );
}

/** Scrolls to #hash after navigation, or to the top on route change. */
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
  useAmbientMotion();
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
