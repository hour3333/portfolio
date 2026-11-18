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
   - Optional LIVE / WIP / OFFLINE status chip with a dot (LIVE breathes,
     WIP pulses, OFFLINE is a still grey dot; all still under reduced motion)
   - Year, title, tech tags
   - Project with a detail page: the whole card links there and the long
     description is left out (it lives on the detail page instead)
   - Otherwise: description + source / live demo links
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
  const isOffline = project.status === "OFFLINE";
  const detailHref = project.details ? `/projects/${project.id}` : undefined;

  return (
    <article
      className={cn(
        "spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg",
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
              isLive ? "border-success/30 text-success" : isOffline ? "border-border text-secondary" : "border-warning/30 text-warning"
            )}
          >
            {/* LIVE: a ring breathes out of the dot; WIP: the dot fades in and out; OFFLINE: still */}
            <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
              {isLive && <span className="animate-status-breathe absolute inset-0 rounded-full bg-success" />}
              <span
                className={cn(
                  "relative h-1.5 w-1.5 rounded-full",
                  isLive ? "bg-success" : isOffline ? "bg-secondary" : "animate-pulse bg-warning"
                )}
              />
            </span>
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
          {detailHref ? (
            // after: stretches this link over the whole card, so a click anywhere opens the detail page
            <Link
              href={detailHref}
              className="after:absolute after:inset-0 after:z-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        {!detailHref && (
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">{project.description}</p>
        )}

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
          {detailHref && (
            // Visual cue only: the title link already covers the whole card
            <span
              aria-hidden="true"
              className="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-accent"
            >
              View details
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              // relative z-10: stays clickable above the card-wide detail link
              className="relative z-10 inline-flex min-h-[44px] items-center gap-1.5 rounded text-sm text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
              className="relative z-10 inline-flex min-h-[44px] items-center gap-1 rounded text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
