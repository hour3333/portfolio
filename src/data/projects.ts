import { ProjectItem } from "@/types";

/* ========================================================================
   Projects Data Source
   ========================================================================
   Centralized data file for all portfolio projects.
   - Easy to maintain: Add, remove, or reorder projects here.
   - Status supports "LIVE" or "WIP".
   ======================================================================== */

export const projectsData: ProjectItem[] = [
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
];

/** Projects with a detail page at /projects/<id> */
export const detailProjects = projectsData.filter((project) => project.details);

export function getProject(id: string): ProjectItem | undefined {
  return projectsData.find((project) => project.id === id);
}
