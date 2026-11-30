/**
 * Author-facing notes about unconfirmed content.
 * Rendered only in development; stripped from production builds.
 */
export function Pending({ items }: { items?: string[] }) {
  if (!import.meta.env.DEV || !items?.length) return null;
  return (
    <aside className="pending" aria-label="Unconfirmed content (dev only)">
      <strong>To confirm · dev only</strong>
      <ul>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </aside>
  );
}
