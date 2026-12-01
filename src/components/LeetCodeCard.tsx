import type { CSSProperties } from "react";
import { leetcodeUrl, site } from "../data/site";
import { ArrowUpRight, Code } from "./Icons";

const WEEKS = 26;

/**
 * LeetCode profile summary.
 *
 * Configure in src/data/site.ts → `leetcode`:
 *   username → enables the profile button
 *   stats    → your real solved counts (copied from your profile, never fetched)
 *
 * The activity heatmap has no data source yet, so it always shows an empty
 * grid with a "coming soon" overlay — it never renders invented activity.
 */
export function LeetCodeCard() {
  const { username, stats } = site.leetcode;
  const total = stats?.solved ?? null;
  const rows: { key: "easy" | "medium" | "hard"; label: string; tone: number }[] = [
    { key: "easy", label: "Easy", tone: 0.45 },
    { key: "medium", label: "Medium", tone: 0.7 },
    { key: "hard", label: "Hard", tone: 1 },
  ];

  return (
    <div className="panel" aria-labelledby="lc-title">
      <div className="panel-head">
        <div className="lc-identity">
          <span className="lc-logo" aria-hidden="true">
            <Code />
          </span>
          <div>
            <h3 id="lc-title">LeetCode</h3>
            <small>{username ? `@${username}` : "Profile link coming soon"}</small>
          </div>
        </div>
        {!stats && <span className="badge">Integration pending</span>}
      </div>

      <div className="panel-body">
        <div className="lc-stats">
          <div>
            <span className="label">Solved</span>
            <span className={`value${total == null ? " empty" : ""}`}>{total ?? "—"}</span>
          </div>
          {rows.map((r) => {
            const v = stats?.[r.key] ?? null;
            const pct = v != null && total ? Math.round((v / total) * 100) : 0;
            return (
              <div key={r.key}>
                <span className="label">{r.label}</span>
                <span className={`value${v == null ? " empty" : ""}`}>{v ?? "—"}</span>
                <span className="lc-bar" aria-hidden="true">
                  <span style={{ "--pct": `${pct}%`, "--tone": r.tone } as CSSProperties} />
                </span>
              </div>
            );
          })}
        </div>

        <div className="heatmap" role="img" aria-label="Submission activity heatmap — not yet connected">
          <div className="heatmap-grid" aria-hidden="true">
            {Array.from({ length: WEEKS * 7 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="heatmap-empty">
            <strong>Profile integration coming soon</strong>
            <span>Activity will appear here once my LeetCode profile is connected.</span>
          </div>
        </div>

        <div className="panel-foot">
          <p>{stats?.asOf ? `Counts as of ${stats.asOf}` : "No statistics shown until verified."}</p>
          {username ? (
            <a className="btn btn-secondary btn-sm" href={leetcodeUrl(username)} target="_blank" rel="noreferrer">
              View profile <ArrowUpRight />
            </a>
          ) : (
            <button className="btn btn-secondary btn-sm" type="button" disabled>
              View profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
