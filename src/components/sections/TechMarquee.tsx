import React from "react";
import { Container } from "@/components/ui/Container";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { sampleSkills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/* ========================================================================
   TechMarquee — an endless, slowly sliding row of the tech you use
   ========================================================================
   Built from sampleSkills (data/portfolio.ts), so it updates with your
   skills. The row is drawn twice and slid by half its width, which makes
   the loop seamless; the copy is hidden from screen readers. Pauses on
   hover; edges fade out. Reduced motion: no sliding.
   ======================================================================== */

export const TechMarquee: React.FC<{ className?: string }> = ({ className }) => {
  const skills = [...new Set(sampleSkills.flatMap((group) => group.skills))];

  const row = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      aria-label={copy ? undefined : "Technologies I use"}
      className="flex shrink-0 items-center gap-3 pr-3"
    >
      {skills.map((skill) => {
        const Icon = TECH_ICON_MAP[skill];
        return (
          <li
            key={skill}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-primary sm:text-sm"
          >
            {Icon && <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />}
            {skill}
          </li>
        );
      })}
    </ul>
  );

  return (
    <section aria-label="Tech stack" className={cn("py-6 sm:py-10", className)}>
      <Container>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </Container>
    </section>
  );
};
