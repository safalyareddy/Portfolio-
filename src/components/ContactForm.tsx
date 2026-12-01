import { useState, type FormEvent } from "react";
import { site } from "../data/site";
import { ArrowRight } from "./Icons";

type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (!data.name.trim()) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email.trim())) e.email = "Please enter a valid email address.";
  if (data.message.trim().length < 10) e.message = "Please write at least a sentence (10+ characters).";
  return e;
}

/**
 * Contact form. If VITE_CONTACT_FORM_ENDPOINT is set at build time, submits
 * JSON to that endpoint (e.g. a free Formspree / Web3Forms form). Otherwise it
 * opens the visitor's email client with the message pre-filled — no backend,
 * no third party, nothing stored.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    if (fd.get("company")) return; // honeypot
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }

    if (!ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus({ kind: "success", message: "Your email app should open with the message ready to send." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "success", message: "Thanks — your message was sent. I’ll reply by email." });
    } catch {
      setStatus({
        kind: "error",
        message: `Something went wrong sending that. You can email me directly at ${site.email}.`,
      });
    }
  }

  const field = (name: keyof Errors, label: string, props: Record<string, unknown>, textarea = false) => {
    const id = `contact-${name}`;
    const err = errors[name];
    const common = {
      id,
      name,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `${id}-error` : undefined,
      ...props,
    };
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <span className="line">{textarea ? <textarea {...common} /> : <input {...common} />}</span>
        {err && (
          <span id={`${id}-error`} className="field-error">
            {err}
          </span>
        )}
      </div>
    );
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <div className="form-head">
        <h3 id="form-title">Or leave a note</h3>
        <p>
          {ENDPOINT
            ? "Sent straight to my inbox."
            : "Opens your email app with the message ready to send. Nothing is stored here."}
        </p>
      </div>
      {field("name", "Name", { type: "text", autoComplete: "name", required: true, maxLength: 120 })}
      {field("email", "Email", { type: "email", autoComplete: "email", required: true, maxLength: 200 })}
      {field("message", "Message", { required: true, maxLength: 4000, rows: 5 }, true)}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-actions">
        <button className="btn" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : ENDPOINT ? "Send message" : "Compose email"}
          <ArrowRight />
        </button>
        <p className="form-status" role="status" aria-live="polite" data-kind={status.kind}>
          {status.message ?? ""}
        </p>
      </div>
    </form>
  );
}
