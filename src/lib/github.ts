import { cacheLife } from "next/cache";

/* ========================================================================
   GitHub stats for the Highlights strip
   ========================================================================
   Public data only (no token). Cached for a day, so the site makes at most
   a handful of GitHub API calls per day — well under the 60/hour limit.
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

/** Throws if GitHub can't be reached — errors are not cached, so it retries next time. */
async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  "use cache";
  cacheLife("days");

  const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site" };
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&type=owner`, { headers }),
  ]);
  if (!userRes.ok || !reposRes.ok) {
    throw new Error(`GitHub API responded ${userRes.status}/${reposRes.status}`);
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

/** GitHub stats, or null if GitHub is unavailable (the strip then hides those tiles). */
export async function getGitHubStats(username: string): Promise<GitHubStats | null> {
  try {
    return await fetchGitHubStats(username);
  } catch {
    return null;
  }
}

/** "https://github.com/hour3333" → "hour3333" */
export function githubUsername(profileUrl: string): string | null {
  const match = profileUrl.match(/github\.com\/([^/?#]+)/i);
  return match?.[1] ?? null;
}
