import { useResume } from "../hooks/useResume";
import { FileText } from "./Icons";

/**
 * Opens the résumé PDF in a new tab when public/resume.pdf exists;
 * otherwise falls back to an email request (never a dead link).
 */
export function ResumeButton({
  variant = "primary",
  size,
  label = "Résumé",
  className = "",
}: {
  variant?: "primary" | "secondary";
  size?: "sm";
  label?: string;
  className?: string;
}) {
  const resume = useResume();
  const cls = `btn btn-${variant}${size ? ` btn-${size}` : ""} ${className}`.trim();

  if (resume.status === "available") {
    return (
      <a className={cls} href={resume.href} target="_blank" rel="noopener" type="application/pdf">
        <FileText /> {label}
        <span className="sr-only"> (PDF, opens in a new tab)</span>
      </a>
    );
  }
  return (
    <a
      className={cls}
      href={resume.href}
      title="Résumé PDF coming soon — this opens an email to request it"
      data-resume-fallback=""
    >
      <FileText /> {label}
      <span className="sr-only"> (request by email)</span>
    </a>
  );
}
