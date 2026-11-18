import type { ProjectItem } from "@/types";

/* ========================================================================
   Project links that work — no dead "Source" / "Live demo" buttons
   ========================================================================
   Runs at build time (the site is a static export; a daily rebuild keeps
   it fresh). Each project's `github` and `link` URL is checked once:
     · answers 404 / 410 (e.g. a private GitHub repo, a GitHub Pages site
       that was turned off) → that button is left out
     · anything else, including a timeout or no network → kept as it is,
       so a short outage never hides a working link
   Make a repo public again and its button comes back on the next build.
   ======================================================================== */

const checks = new Map<string, Promise<boolean>>();

/** False only when the URL clearly doesn't exist */
function isReachable(url: string): Promise<boolean> {
  let check = checks.get(url);
  if (!check) {
    check = fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "portfolio-site link check" },
      signal: AbortSignal.timeout(8000),
    })
      .then((res) => res.status !== 404 && res.status !== 410)
      .catch(() => true);
    checks.set(url, check);
  }
  return check;
}

/** The project without links that lead nowhere */
export async function withWorkingLinks(project: ProjectItem): Promise<ProjectItem> {
  const [githubOk, linkOk] = await Promise.all([
    project.github ? isReachable(project.github) : Promise.resolve(false),
    project.link ? isReachable(project.link) : Promise.resolve(false),
  ]);
  return {
    ...project,
    github: githubOk ? project.github : undefined,
    link: linkOk ? project.link : undefined,
  };
}

export function withWorkingLinksAll(projects: ProjectItem[]): Promise<ProjectItem[]> {
  return Promise.all(projects.map(withWorkingLinks));
}

/**
 * The GitHub profile link for "See all projects on GitHub", or null when
 * the profile has no public repos to show. Unknown count (GitHub
 * unavailable) keeps the link.
 */
export function allProjectsLink(profileUrl: string | undefined, publicRepos: number | undefined): string | null {
  if (!profileUrl) return null;
  return publicRepos === 0 ? null : profileUrl;
}
