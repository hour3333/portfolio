import { execFileSync } from "node:child_process";

/* ========================================================================
   Build info — "Last updated" date for the Footer
   ========================================================================
   Server only, runs at build time (the site is a static export).
   Uses the date of the latest git commit, not the build date: the site
   also rebuilds every day for fresh GitHub stats, and that isn't an update.
   The date is the commit's own calendar day (git's %cs), so no time zone
   is involved. Null when git isn't available; the Footer then hides it.
   fileLastUpdated() gives the same for one file (used by the sitemap).
   ======================================================================== */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export interface LastUpdated {
  /** "2026-11-18", for <time dateTime> */
  iso: string;
  /** "18 Nov 2026" */
  label: string;
}

let cached: LastUpdated | null | undefined;

export function getLastUpdated(): LastUpdated | null {
  if (cached !== undefined) return cached;
  cached = null;
  try {
    const iso = commitDate();
    const match = iso && /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (iso && match) {
      const [, year, month, day] = match;
      cached = { iso, label: `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}` };
    }
  } catch {
    // No git (e.g. building from a zip): leave the date out
  }
  return cached;
}

/** Day of the latest commit, overall or for one file ("2026-11-18"), or null without git */
function commitDate(file?: string): string | null {
  try {
    // execFile (no shell): the file name is passed as-is, never run as a command
    const args = ["log", "-1", "--format=%cs", ...(file ? ["--", file] : [])];
    const out = execFileSync("git", args, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

/** When a file last changed (for the sitemap), e.g. "2026-11-18"; null without git */
export function fileLastUpdated(file: string): string | null {
  return commitDate(file);
}
