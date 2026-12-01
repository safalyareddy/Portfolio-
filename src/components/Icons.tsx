type P = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** External / outward link. */
export const ArrowUpRight = ({ className = "ne" }: P) => (
  <svg {...base} className={className}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);
/** Forward / continue. */
export const ArrowRight = ({ className = "e" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const ArrowLeft = ({ className = "w" }: P) => (
  <svg {...base} className={className}>
    <path d="M20 12H4M10 18l-6-6 6-6" />
  </svg>
);
/** In-page: down into the document. */
export const ArrowDownRight = ({ className = "go" }: P) => (
  <svg {...base} className={className}>
    <path d="M7 7l10 10M17 8.5V17H8.5" />
  </svg>
);
