import React from "react";
import { Briefcase, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { sampleExperiences } from "@/data/portfolio";
import { ExperienceItem } from "@/types";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   Experience Section — jobs as a vertical timeline
   ========================================================================
   Data comes from sampleExperiences in src/data/portfolio.ts (newest first).
   Each job is a card on a line with a dot; period and location are
   optional and simply hidden when left out. Renders nothing if empty.
   ======================================================================== */

export interface ExperienceProps {
  heading?: string;
  subtitle?: string;
  experiences?: ExperienceItem[];
  className?: string;
}

export const Experience: React.FC<ExperienceProps> = ({
  heading = "Where I've Worked",
  subtitle = "Hands-on IT work alongside my studies.",
  experiences = sampleExperiences,
  className,
}) => {
  if (experiences.length === 0) return null;

  return (
    <section id="experience" aria-label="Experience" className={cn("py-12 sm:py-24", className)}>
      <Container>
        <Reveal group>
          <SectionHeader index="02" label="Experience" title={heading} subtitle={subtitle} />
        </Reveal>

        <ol className="relative space-y-4 border-l border-border pl-6 sm:ml-2 sm:pl-10">
          {experiences.map((job, i) => (
            <li key={job.id} className="relative">
              {/* Timeline dot, centred on the line */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/15 sm:-left-[47px]"
              />

              <Reveal delay={i * 80}>
                <article className="rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md sm:p-7">
                  <header className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-primary">
                        <Briefcase className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        {job.role}
                        <span className="font-normal text-secondary">at</span>
                        {job.company}
                      </h3>
                      {job.location && (
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-secondary">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {job.location}
                        </p>
                      )}
                    </div>
                    {job.period && (
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary sm:pt-1.5">
                        {job.period}
                      </p>
                    )}
                  </header>

                  <ul className="mt-5 space-y-2.5">
                    {job.description.map((point) => (
                      <li key={point} className="flex gap-3 leading-relaxed text-secondary">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {job.technologies && job.technologies.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills used">
                      {job.technologies.map((tech, t) => {
                        const TechIcon = TECH_ICON_MAP[tech];
                        return (
                          <li
                            key={tech}
                            style={staggerStyle(t)}
                            className="reveal-item inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs text-primary"
                          >
                            {TechIcon && <TechIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                            {tech}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};
