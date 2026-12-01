import { Link } from "react-router-dom";
import { useMeta } from "../hooks/useMeta";
import { ArrowLeft } from "../components/Icons";
import { Line } from "../components/Reveal";

export default function NotFound() {
  useMeta({ title: "Page not found", path: "/404" });
  return (
    <section className="nf wrap" aria-labelledby="nf-title">
      <p className="label">
        <b>404</b> Not in the index
      </p>
      <h1 id="nf-title" style={{ marginTop: "var(--s-6)" }}>
        <Line className="ln-load" i={0}>
          Nothing
        </Line>
        <Line className="ln-load" i={1}>
          <span className="it">here</span>
          <span className="stop">.</span>
        </Line>
      </h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="alink">
        <ArrowLeft />
        <span>Back to the index</span>
      </Link>
    </section>
  );
}
