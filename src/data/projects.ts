import { ProjectItem } from "@/types";

/* ========================================================================
   Projects Data Source
   ========================================================================
   Centralized data file for all portfolio projects.
   - Easy to maintain: Add, remove, or reorder projects here.
   - Strictly grounded in realistic student/developer software projects.
   - Status supports "LIVE" or "WIP".
   ======================================================================== */

export const projectsData: ProjectItem[] = [
  {
    id: "portfolio-website",
    title: "Minimal Developer Portfolio",
    year: "2026",
    description: "Personal portfolio website engineered with Next.js App Router, Tailwind CSS, and strict type safety. Designed with an editorial aesthetic and zero layout shift.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    link: "https://example.com",
    github: "https://github.com/alexmorgan/portfolio",
    status: "LIVE",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "algorithm-visualizer",
    title: "Sorting & Graph Algorithm Visualizer",
    year: "2025",
    description: "Interactive web visualizer demonstrating sorting methods and Dijkstra's pathfinding algorithm with real-time speed adjustments and step-by-step state traversal.",
    tags: ["React", "JavaScript", "HTML", "CSS"],
    link: "https://example.com/algo-visualizer",
    github: "https://github.com/alexmorgan/algorithm-visualizer",
    status: "LIVE",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "cli-task-manager",
    title: "Terminal Productivity Suite",
    year: "2025",
    description: "Lightweight command-line utility for tracking project tasks, daily milestones, and developer notes with JSON persistence and custom tag filters.",
    tags: ["Python", "Git", "VS Code"],
    github: "https://github.com/alexmorgan/terminal-tasks",
    status: "LIVE",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    id: "memory-allocator",
    title: "Memory Allocation Simulator",
    year: "2025",
    description: "Systems programming tool simulating dynamic memory allocation algorithms (first-fit, best-fit, buddy allocation) with visual heap fragmentation analysis.",
    tags: ["C", "C++", "Systems"],
    github: "https://github.com/alexmorgan/memory-alloc-sim",
    status: "WIP",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    featured: false,
  },
];
