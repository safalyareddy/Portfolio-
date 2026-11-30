import { Link } from "react-router-dom";
import { useMeta } from "../hooks/useMeta";

export default function NotFound() {
  useMeta({ title: "Page not found", path: "/404" });
  return (
    <section className="container not-found" aria-labelledby="nf-title">
      <p className="eyebrow">404</p>
      <h1 id="nf-title">Nothing here.</h1>
      <p className="muted">The page you’re looking for doesn’t exist or has moved.</p>
      <p>
        <Link className="btn" to="/">
          Back to home
        </Link>
      </p>
    </section>
  );
}
