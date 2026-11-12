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
  {
    id: "portfolio",
    title: "Personal Portfolio",
    year: "2026",
    description:
      "This website. Built with Next.js, React and TypeScript: light and dark theme with a circle transition, a flippable ID card with a real QR code, live GitHub stats, a tech orbit that turns as you scroll and smooth page transitions.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://fangyuke.vercel.app",
    github: "https://github.com/hour3333/portfolio",
    status: "LIVE",
    image: "/images/projects/portfolio.jpg",
    details: true,
  },
  {
    id: "cambodia-trip-planner",
    title: "Chhnorng – Cambodia Trip Planner",
    year: "2026",
    description:
      "A bilingual (English / Khmer) trip planner for Cambodia. A 4-step wizard builds a trip by length, group, budget and interests, with a transport guide (train, flights, vans, boats, tuk-tuks), a USD / Riel budget calculator, a province map and a packing checklist.",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript", "GitHub Pages"],
    link: "https://hour3333.github.io/cambodia-trip-planner/",
    github: "https://github.com/hour3333/cambodia-trip-planner",
    status: "LIVE",
    image: "/images/projects/cambodia-trip-planner.jpg",
    details: true,
  },
];

/** Projects with a detail page at /projects/<id> */
export const detailProjects = projectsData.filter((project) => project.details);

export function getProject(id: string): ProjectItem | undefined {
  return projectsData.find((project) => project.id === id);
}
