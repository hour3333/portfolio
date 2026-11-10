"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProjectItem } from "@/types";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   ProjectCard
   ========================================================================
   - Preview image with gentle zoom on hover, graceful fallback
   - Optional LIVE / WIP status chip
   - Year, title, description, tech tags
   - Source / live demo links
   - Card lifts slightly on hover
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
  const isLive = project.status === "LIVE";

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg",
        className
      )}
    >
      {/* ── Preview ── */}
      <div className="relative m-2 mb-0 aspect-[16/10] overflow-hidden rounded-xl bg-surface-muted">
        {!imageError && project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            onError={() => setImageError(true)}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-dots p-6 text-center">
            <Code2 className="mb-2 h-8 w-8 text-secondary" aria-hidden="true" />
            <span className="font-mono text-xs text-secondary">{project.title}</span>
          </div>
        )}

        {project.status && (
          <span
            className={cn(
              "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border bg-surface px-2.5 py-1 font-mono text-xs font-medium",
              isLive ? "border-success/30 text-success" : "border-warning/30 text-warning"
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full", isLive ? "bg-success" : "bg-warning")}
            />
            {project.status}
          </span>
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="mb-2 flex items-center justify-between font-mono text-xs text-secondary">
          <span>{project.year}</span>
          {project.featured && <span className="text-accent">Featured</span>}
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-primary transition-colors duration-200 group-hover:text-accent">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <li
              key={tag}
              style={staggerStyle(i + 2)}
              className="reveal-item rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-secondary"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* ── Links ── */}
        <div className="mt-auto flex items-center gap-5 pt-6">
          {project.details && (
            <Link
              href={`/projects/${project.id}`}
              aria-label={`Read more about ${project.title}`}
              className="group/more inline-flex min-h-[44px] items-center gap-1 rounded text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Read more
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/more:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <GithubIcon className="h-4 w-4" />
              Source
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.title}`}
              className="inline-flex min-h-[44px] items-center gap-1 rounded text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {!project.link && !project.github && !project.details && (
            <span className="font-mono text-xs text-secondary">Internal project</span>
          )}
        </div>
      </div>
    </article>
  );
};
