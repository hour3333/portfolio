"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ExternalLink, Calendar, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   ProjectCard — Reusable Project Card Component
   ========================================================================
   Features:
   - Large preview image with Next.js Image optimization & graceful fallback
   - Optional LIVE / WIP status pill
   - Creation year
   - Project title (Roboto Mono Bold 700)
   - Short description (Roboto Mono text-sm text-secondary)
   - Minimal technology tags
   - GitHub repository & Live demo links with accessible labels
   - Clean card styling with thin borders and subtle hover transitions
   ======================================================================== */

export interface ProjectCardProps {
  project: ProjectItem;
  priority?: boolean;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  priority = false,
  className,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={cn(
        "group flex flex-col rounded-xl border border-border bg-white shadow-xs overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-sm",
        className
      )}
    >
      {/* ── Large Preview Image ── */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted">
        {!imageError && project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageError(true)}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          /* Fallback minimal visual */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <Code2 className="h-8 w-8 text-secondary/50 mb-2" aria-hidden="true" />
            <span className="font-mono text-xs text-secondary">{project.title}</span>
          </div>
        )}

        {/* Status Indicator (LIVE or WIP) */}
        {project.status && (
          <div className="absolute top-3.5 right-3.5">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium backdrop-blur-md border shadow-xs transition-colors",
                project.status === "LIVE"
                  ? "bg-white/95 text-success border-success/30"
                  : "bg-white/95 text-[#B87A00] border-[#B87A00]/30"
              )}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  project.status === "LIVE" ? "bg-success" : "bg-[#B87A00]"
                )}
              />
              {project.status}
            </span>
          </div>
        )}
      </div>

      {/* ── Card Content ── */}
      <div className="flex flex-1 flex-col p-5 sm:p-7 justify-between">
        <div>
          {/* Header: Year & Category meta */}
          <div className="flex items-center justify-between text-xs font-mono text-secondary mb-2.5">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-secondary/70" aria-hidden="true" />
              <span>{project.year}</span>
            </div>
            {project.featured && (
              <span className="text-[11px] font-mono text-accent">Featured</span>
            )}
          </div>

          {/* Project Title (Roboto Mono Bold 700) */}
          <h3 className="font-mono font-bold text-lg text-primary tracking-tight group-hover:text-accent transition-colors duration-200 break-words">
            {project.title}
          </h3>

          {/* Short Description */}
          <p className="mt-3 font-mono text-xs sm:text-sm text-secondary leading-relaxed break-words">
            {project.description}
          </p>

          {/* Technology Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-[11px] font-mono font-normal border border-border bg-surface-muted/60 text-secondary hover:text-primary transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* ── Action Links (GitHub & Live Demo) ── */}
        <div className="mt-6 pt-5 border-t border-border flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 min-h-[44px] font-mono text-xs text-secondary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <GithubIcon className="h-4 w-4" />
                <span>Source</span>
              </a>
            )}

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 min-h-[44px] font-mono text-xs text-accent hover:text-accent-hover font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                aria-label={`View live demo of ${project.title}`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          {!project.link && !project.github && (
            <span className="font-mono text-xs text-secondary/60">Internal Project</span>
          )}
        </div>
      </div>
    </article>
  );
};
