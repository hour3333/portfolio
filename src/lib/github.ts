/* ========================================================================
   GitHub stats for the Highlights strip
   ========================================================================
   Public data only. Fetched once per build (the site is a static export),
   so the numbers update whenever the site is rebuilt — a daily scheduled
   rebuild keeps them fresh. If GITHUB_TOKEN is set (the deploy workflow
   passes GitHub's built-in token), it's sent along: same public data, but
   the build no longer hits the 60-an-hour limit for anonymous calls.
   ======================================================================== */

export interface GitHubStats {
  publicRepos: number;
  /** Languages GitHub detected across your own (non-fork) repos, most used first */
  languages: string[];
  /** When the GitHub account was created (ISO date) */
  joined: string;
}

interface GitHubUser {
  public_repos: number;
  created_at: string;
}

interface GitHubRepo {
  fork: boolean;
  language: string | null;
}

/** Throws if GitHub can't be reached. */
async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, { headers }),
  ]);
  if (!userRes.ok || !reposRes.ok) {
    const limit = userRes.headers.get("x-ratelimit-remaining");
    throw new Error(`GitHub API responded ${userRes.status}/${reposRes.status}${limit !== null ? ` (rate limit left: ${limit})` : ""}`);
  }

  const user = (await userRes.json()) as GitHubUser;
  const repos = (await reposRes.json()) as GitHubRepo[];

  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const languages = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);

  return { publicRepos: user.public_repos, languages, joined: user.created_at };
}

const statsCache = new Map<string, Promise<GitHubStats | null>>();

/**
 * GitHub stats, or null if GitHub is unavailable (the strip then hides those
 * tiles). Asked once per build process: Highlights and the Projects section
 * share the answer.
 */
export function getGitHubStats(username: string): Promise<GitHubStats | null> {
  let stats = statsCache.get(username);
  if (!stats) {
    stats = fetchGitHubStats(username).catch((error: unknown) => {
      // Shows in the build log, so a missing stats tile can be explained
      console.warn(`GitHub stats unavailable: ${error instanceof Error ? error.message : String(error)}`);
      return null;
    });
    statsCache.set(username, stats);
  }
  return stats;
}

/** "https://github.com/hour3333" → "hour3333" */
export function githubUsername(profileUrl: string): string | null {
  const match = profileUrl.match(/github\.com\/([^/?#]+)/i);
  return match?.[1] ?? null;
}
