"use client";

import React, { useState, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";
import { ProjectItem } from "@/types";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   Projects Section
   ========================================================================
   - Data-driven from src/data/projects.ts
   - Filter pills (All / Live / WIP); OFFLINE projects show under All only
   - Cards reveal with a slight stagger as they scroll in
   - Used on the homepage (index="03") and as the /projects page (titleAs="h1")
   ======================================================================== */

type Filter = "ALL" | "LIVE" | "WIP";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "LIVE", label: "Live" },
  { value: "WIP", label: "In progress" },
];

export interface ProjectsProps {
  title?: string;
  subtitle?: string;
  projects?: ProjectItem[];
  /** "See all projects on GitHub" link; null hides it (left out = your GitHub profile) */
  allProjectsUrl?: string | null;
  /** Section number shown above the title, e.g. "03" (none on its own page) */
  index?: string;
  titleAs?: "h1" | "h2";
  className?: string;
}

export const Projects: React.FC<ProjectsProps> = ({
  title = "Things I've Built",
  subtitle = "What I'm building right now. More projects on the way.",
  projects = projectsData,
  allProjectsUrl = siteConfig.socials.find((s) => s.platform === "GitHub")?.url || undefined,
  index,
  titleAs = "h2",
  className,
}) => {
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((project) => project.status === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section id="projects" aria-label="Projects" className={cn("py-12 sm:py-24", className)}>
      <Container>
        <Reveal group className="mb-8 flex flex-col justify-between gap-5 sm:mb-14 sm:gap-6 md:flex-row md:items-end">
          <SectionHeader index={index} label="Projects" title={title} subtitle={subtitle} titleAs={titleAs} className="mb-0 sm:mb-0" />

          <div
            role="group"
            aria-label="Filter projects by status"
            style={staggerStyle(3)}
            className="reveal-item inline-flex self-start rounded-xl border border-border bg-surface p-1 md:self-end"
          >
            {FILTERS.map(({ value, label }) => {
              const isActive = activeFilter === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActiveFilter(value)}
                  aria-pressed={isActive}
                  className={cn(
                    "min-h-[44px] cursor-pointer rounded-lg px-4 sm:min-h-[36px] sm:px-3.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isActive
                      ? "bg-primary text-background"
                      : "text-secondary hover:bg-surface-muted hover:text-primary"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border px-6 py-14 text-center text-sm text-secondary">
            No {FILTERS.find((f) => f.value === activeFilter)!.label.toLowerCase()} projects yet. Check back soon.
          </p>
        ) : (
          <div
            className={cn(
              "grid grid-cols-1 gap-6 lg:gap-8",
              // A single project gets a centered, comfortable width instead of half a grid
              filteredProjects.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-2xl"
            )}
          >
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 100}>
                <ProjectCard project={project} priority={index < 2} />
              </Reveal>
            ))}
          </div>
        )}

        {allProjectsUrl && (
        <div className="mt-14 text-center">
          <a
            href={allProjectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            See all projects on GitHub
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
        )}
      </Container>
    </section>
  );
};
