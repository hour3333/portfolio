"use client";

import React, { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";
import { ProjectItem } from "@/types";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Projects Section Component
   ========================================================================
   Section heading: "Things I've Built"
   Design inspiration: Minimalist developer portfolio
   Features:
   - Clean project cards with large preview images & thin borders
   - Metadata: creation year, title (Roboto Mono Bold), tags, short description
   - Direct source code & live demo links
   - Optional LIVE or WIP badges
   - Filter pills (All, Live, Works in Progress)
   - "See All Projects →" link at the bottom
   - Fully data-driven from `src/data/projects.ts`
   ======================================================================== */

export interface ProjectsProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  projects?: ProjectItem[];
  allProjectsUrl?: string;
  className?: string;
}

export const Projects: React.FC<ProjectsProps> = ({
  title = "Things I've Built",
  subtitle = "Selected applications, open-source utilities, and algorithmic experiments.",
  badgeText = "Featured Work",
  projects = projectsData,
  allProjectsUrl = siteConfig.socials.find((s) => s.platform === "GitHub")?.url || "https://github.com",
  className,
}) => {
  const [activeFilter, setActiveFilter] = useState<"ALL" | "LIVE" | "WIP">("ALL");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((project) => project.status === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section
      id="projects"
      aria-label="Projects and Selected Work"
      className={cn("py-20 md:py-28 border-t border-border bg-background", className)}
    >
      <Container>
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-white text-xs font-mono text-secondary mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>{badgeText}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-primary">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-4 font-mono text-secondary text-sm sm:text-base leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {/* ── Status Filters (Minimalist Pills) ── */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-end">
            {(["ALL", "LIVE", "WIP"] as const).map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "px-3.5 py-1.5 min-h-[38px] rounded-lg font-mono text-xs transition-colors duration-200 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isActive
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-secondary border-border hover:text-primary hover:bg-surface-muted"
                  )}
                >
                  {filter === "ALL" ? "All Projects" : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Projects Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>

        {/* ── "See All Projects →" Footer Link ── */}
        <div className="mt-14 sm:mt-16 text-center">
          <a
            href={allProjectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] font-mono text-sm font-medium text-accent hover:text-accent-hover transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent group"
          >
            <span>See All Projects</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </section>
  );
};
