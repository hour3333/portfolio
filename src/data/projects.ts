import { ProjectItem } from "@/types";

/* ========================================================================
   Projects Data Source
   ========================================================================
   Centralized data file for all portfolio projects.
   - Easy to maintain: Add, remove, or reorder projects here.
   - Status supports "LIVE", "WIP" or "OFFLINE".
   ======================================================================== */

export const projectsData: ProjectItem[] = [
  {
    id: "nextstep-cambodia",
    title: "NextStep Cambodia – University Guide",
    year: "2026",
    description:
      "A Khmer and English guide that helps Cambodian students choose a university: fees, majors, a school map and an AI assistant that only uses sourced data.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Claude API", "Cloudflare"],
    link: "https://nextstep-kh.pages.dev",
    status: "LIVE",
    image: "/images/projects/nextstep-cambodia.jpg",
    details: true,
  },
  {
    id: "trading-bot",
    title: "AI Trading Signal Bot",
    year: "2026",
    description:
      "Telegram bot that tracks gold (XAU/USD) and Bitcoin, runs technical analysis and backtests, and sends paper-trading signals and news alerts with Gemini AI explanations. Built with a C++20 core, a sandboxed Python worker and SQLite, packaged with Docker for Railway. Paper-only: it never places real trades.",
    tags: ["C++", "Python", "Gemini AI", "Telegram", "Docker", "Railway"],
    github: "https://github.com/hour3333/trading-bot",
    status: "WIP",
    // Illustration, not a screenshot — replace with a real screenshot any time.
    image: "/images/projects/trading-bot.jpg",
    featured: true,
    details: true,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    year: "2026",
    description:
      "This website. Built with Next.js, React and TypeScript: light and dark theme with a circle transition, a flippable ID card with a real QR code, live GitHub stats, a tech orbit that turns as you scroll and smooth page transitions.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare"],
    link: "https://fangyuke.pages.dev",
    github: "https://github.com/hour3333/portfolio",
    status: "LIVE",
    image: "/images/projects/portfolio.jpg",
    details: true,
  },
  {
    id: "cambodia-trip-planner",
    title: "Cambodia Odyssey – Trip Planner",
    year: "2026",
    description:
      "A trip planner for Siem Reap, Phnom Penh and Preah Sihanouk. Pick your days, pace, budget and interests, and it builds a day-by-day plan with transport, places to stay and a cost estimate in US dollars or Riel. Also has a guide for each province, a transport guide and travel tips.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "GitHub Pages"],
    // Was live at https://hour3333.github.io/cambodia-trip-planner/ (GitHub Pages);
    // offline since the repo went private (Nov 2026). Add `link` back when it's online again.
    github: "https://github.com/hour3333/cambodia-trip-planner",
    status: "OFFLINE",
    image: "/images/projects/cambodia-odyssey.jpg",
    details: true,
  },
];

/** Projects with a detail page at /projects/<id> */
export const detailProjects = projectsData.filter((project) => project.details);

export function getProject(id: string): ProjectItem | undefined {
  return projectsData.find((project) => project.id === id);
}

/**
 * The projects before and after `id` among those with a detail page.
 * Wraps around (the last one's "next" is the first). Null when there is
 * no other detail page to link to.
 */
export function getAdjacentProjects(
  id: string
): { previous: ProjectItem; next: ProjectItem } | null {
  const index = detailProjects.findIndex((project) => project.id === id);
  const count = detailProjects.length;
  if (index === -1 || count < 2) return null;

  return {
    previous: detailProjects[(index - 1 + count) % count],
    next: detailProjects[(index + 1) % count],
  };
}
