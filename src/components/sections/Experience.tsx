import React from "react";
import { Briefcase, Check, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TimelineProgress } from "@/components/ui/TimelineProgress";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { sampleExperiences } from "@/data/portfolio";
import { ExperienceItem } from "@/types";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   Experience Section — jobs as a vertical timeline
   ========================================================================
   Data comes from sampleExperiences in src/data/portfolio.ts (newest first).
   - The line fills with blue as you scroll; each job's dot lights up when
     it reaches the middle of the screen (ui/TimelineProgress.tsx)
   - Each duty is a tile: "Networking: help set up…" → icon + "Networking"
     + "Help set up…" (no "Title:" → just the text with a tick)
   - Period and location are optional and hidden when left out
   - Renders nothing if there are no jobs
   ======================================================================== */

/** "Networking: help set up …" → { title: "Networking", text: "Help set up …" } */
function splitDuty(point: string): { title?: string; text: string } {
  const match = point.match(/^([^:]{1,30}):\s+(.+)$/);
  if (!match) return { text: point };
  const text = match[2];
  return { title: match[1].trim(), text: text.charAt(0).toUpperCase() + text.slice(1) };
}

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

        <TimelineProgress className="sm:ml-2">
          {/* The line: a grey track, and a blue fill that grows as you scroll */}
          <span aria-hidden="true" className="absolute bottom-3 left-0 top-3 w-px bg-border" />
          <span
            aria-hidden="true"
            className="timeline-fill absolute bottom-3 left-0 top-3 w-px origin-top bg-linear-to-b from-accent to-indigo-500"
          />

          <ol className="space-y-4 pl-6 sm:pl-10">
            {experiences.map((job, i) => {
              const duties = job.description.map(splitDuty);
              // Skills that already have their own tile aren't repeated as chips
              const extraSkills = (job.technologies ?? []).filter((tech) => !duties.some((d) => d.title === tech));
              return (
                <li key={job.id} className="relative">
                  {/* Dot on the line; lights up when the job reaches it (TimelineProgress) */}
                  <span
                    aria-hidden="true"
                    className="timeline-dot absolute -left-[30px] top-9 h-3 w-3 rounded-full bg-accent sm:-left-[46px]"
                  />

                  <Reveal delay={i * 80}>
                    <article className="spotlight relative overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md sm:p-7">
                      {/* Dotted corner, fading out */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 bg-dots [mask-image:radial-gradient(closest-side,#000,transparent)]"
                      />

                      <header className="relative flex items-center gap-4">
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent to-indigo-500 text-on-accent shadow-md"
                        >
                          <Briefcase className="h-5 w-5" />
                        </span>
                        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                          <div>
                            <h3 className="text-xl font-semibold tracking-tight text-primary">{`${job.role} ${job.company}`}</h3>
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
                        </div>
                      </header>

                      {/* What I do: one tile per duty ("Networking: …" → title + text) */}
                      <ul className="relative mt-6 grid gap-3 sm:grid-cols-2">
                        {duties.map((duty, d) => {
                          const DutyIcon = duty.title ? TECH_ICON_MAP[duty.title] : undefined;
                          return (
                            // Icon + title on one row, the sentence full width below (reads well on phones)
                            <li
                              key={duty.text}
                              style={staggerStyle(d)}
                              className="reveal-item rounded-xl border border-border bg-surface-muted p-4"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-light text-accent"
                                >
                                  {DutyIcon ? <DutyIcon className="h-[18px] w-[18px]" /> : <Check className="h-[18px] w-[18px]" />}
                                </span>
                                {duty.title ? (
                                  <span className="font-semibold text-primary">{duty.title}</span>
                                ) : (
                                  <span className="leading-relaxed text-secondary">{duty.text}</span>
                                )}
                              </div>
                              {duty.title && <p className="mt-2.5 leading-relaxed text-secondary">{duty.text}</p>}
                            </li>
                          );
                        })}
                      </ul>

                      {extraSkills.length > 0 && (
                        <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Skills used">
                          {extraSkills.map((tech, t) => {
                            const TechIcon = TECH_ICON_MAP[tech];
                            return (
                              <li
                                key={tech}
                                style={staggerStyle(t + duties.length)}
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
              );
            })}
          </ol>
        </TimelineProgress>
      </Container>
    </section>
  );
};
