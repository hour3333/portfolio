import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdjacentProjects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types";

/* ========================================================================
   ProjectPager — "Previous project" / "Next project" cards
   ========================================================================
   - Shown at the bottom of a project page; only projects with a detail
     page are included, and the list wraps around (last → first)
   - Each card: label, title, first 2 tags, arrow that nudges on hover
   - Side by side from sm, stacked on phones
   - Server component; hidden when there is no other project to link to
   ======================================================================== */

export const ProjectPager: React.FC<{ currentId: string; className?: string }> = ({
  currentId,
  className,
}) => {
  const adjacent = getAdjacentProjects(currentId);
  if (!adjacent) return null;

  return (
    <nav aria-label="More projects" className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <PagerCard project={adjacent.previous} direction="previous" />
      <PagerCard project={adjacent.next} direction="next" />
    </nav>
  );
};

function PagerCard({ project, direction }: { project: ProjectItem; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  const Arrow = isNext ? ArrowRight : ArrowLeft;
  const arrow = (
    <Arrow
      className={cn(
        "h-4 w-4 transition-transform duration-200",
        isNext ? "group-hover:translate-x-0.5" : "group-hover:-translate-x-0.5"
      )}
      aria-hidden="true"
    />
  );

  return (
    <Link
      href={`/projects/${project.id}`}
      rel={isNext ? "next" : "prev"}
      className={cn(
        "spotlight group relative flex min-h-[44px] flex-col gap-3 rounded-2xl border border-border bg-surface p-5 transition-all duration-300",
        "hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        isNext && "sm:items-end sm:text-right"
      )}
    >
      {/* Label + arrow (arrow points the way you go) */}
      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-secondary transition-colors group-hover:text-accent">
        {!isNext && arrow}
        {isNext ? "Next project" : "Previous project"}
        {isNext && arrow}
      </span>

      <span className="text-lg font-semibold leading-snug text-primary">{project.title}</span>

      {/* First two tags (decorative summary; the title is the link name) */}
      <span className={cn("flex flex-wrap gap-2", isNext && "sm:justify-end")} aria-hidden="true">
        {project.tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-secondary"
          >
            {tag}
          </span>
        ))}
      </span>
    </Link>
  );
}
