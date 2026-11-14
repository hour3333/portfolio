import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, GraduationCap, Lightbulb, Rocket, Sparkles, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { studyJourney } from "@/data/portfolio";
import { JourneyItem } from "@/types";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   Study Journey — how I learned, as a path of stops (oldest first)
   ========================================================================
   - Data: studyJourney in src/data/portfolio.ts (schools as told by the
     owner; later dates from GitHub repos and projects)
   - Phones: line on the left, date inside each card. Desktop: three
     columns (date | line | card), so there are no empty gaps.
   - The line fills with the accent gradient as you scroll (CSS scroll
     timeline, .journey-fill in globals.css). Browsers without it, and
     reduced motion, simply show the full line.
   - The last "now" stop glows and has a soft ping.
   ======================================================================== */

const KIND_ICON: Record<JourneyItem["kind"], LucideIcon> = {
  school: GraduationCap,
  idea: Lightbulb,
  start: Rocket,
  build: Code2,
  now: Sparkles,
};

export interface StudyJourneyProps {
  heading?: string;
  subtitle?: string;
  items?: JourneyItem[];
  className?: string;
}

export const StudyJourney: React.FC<StudyJourneyProps> = ({
  heading = "My Study Journey",
  subtitle = "From my first day at school to the code I write today, one step at a time.",
  items = studyJourney,
  className,
}) => {
  if (items.length === 0) return null;

  return (
    <section id="journey" aria-label="Study journey" className={cn("relative py-12 sm:py-24", className)}>
      <Container>
        <Reveal group>
          <SectionHeader index="03" label="Study Journey" title={heading} subtitle={subtitle} />
        </Reveal>

        <div className="relative">
          {/* Track: grey line, with the gradient fill growing over it */}
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-5 w-0.5 -translate-x-1/2 rounded-full bg-border lg:left-[16.5rem]"
          >
            <div className="journey-fill absolute inset-0 rounded-full bg-linear-to-b from-accent to-indigo-500" />
          </div>

          <ol className="relative space-y-6">
            {items.map((item, i) => (
              <Stop key={item.id} item={item} index={i} total={items.length} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

function Stop({ item, index, total }: { item: JourneyItem; index: number; total: number }) {
  const Icon = KIND_ICON[item.kind];
  const isNow = item.kind === "now";

  return (
    <li className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6 lg:grid-cols-[13rem_3rem_minmax(0,1fr)] lg:gap-x-8">
      {/* ── Stop marker on the line ── */}
      <div className="col-start-1 row-start-1 flex justify-center pt-1 lg:col-start-2">
        <span
          aria-hidden="true"
          className={cn(
            "relative flex h-10 w-10 items-center justify-center rounded-full ring-8 ring-background",
            isNow
              ? "bg-linear-to-br from-accent to-indigo-500 text-on-accent shadow-md"
              : "border border-border bg-surface text-accent"
          )}
        >
          {isNow && <span className="absolute inset-0 animate-ping rounded-full bg-accent/30 [animation-duration:2.4s]" />}
          <Icon className="relative h-4.5 w-4.5" />
        </span>
      </div>

      {/* ── Date left of the line (desktop only) ── */}
      <div aria-hidden="true" className="hidden row-start-1 pt-2.5 text-right lg:col-start-1 lg:block">
        <Reveal delay={120}>
          <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
          <p
            className={cn(
              "mt-1 font-mono text-sm uppercase tracking-[0.1em] text-balance",
              isNow ? "text-accent" : "text-primary"
            )}
          >
            {item.date}
          </p>
        </Reveal>
      </div>

      {/* ── Card ── */}
      <Reveal
        delay={80}
        className="col-start-2 row-start-1 min-w-0 lg:col-start-3 lg:max-w-3xl"
      >
        <article
          className={cn(
            "spotlight relative overflow-hidden rounded-2xl border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-6",
            isNow ? "border-accent/40 hover:border-accent/60" : "border-border hover:border-accent/40"
          )}
        >
          {isNow && (
            <div aria-hidden="true" className="bg-glow pointer-events-none absolute -top-16 -right-10 h-40 w-40 opacity-60" />
          )}

          {/* Date inside the card on phones and tablets */}
          <p className="relative mb-2 font-mono text-xs uppercase tracking-[0.14em] text-secondary lg:sr-only">
            <span className="sr-only">
              Step {index + 1} of {total}:{" "}
            </span>
            <span aria-hidden="true" className="text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="mx-2 text-border">
              /
            </span>
            <span className="whitespace-nowrap">{item.date}</span>
          </p>

          <h3 className="relative text-lg font-semibold tracking-tight text-primary sm:text-xl">{item.title}</h3>
          <p className="relative mt-2 leading-relaxed text-secondary">{item.description}</p>

          {item.tags && item.tags.length > 0 && (
            <ul
              className="relative mt-4 flex flex-wrap gap-2"
              aria-label={isNow ? "Currently learning" : "Topics"}
            >
              {item.tags.map((tag, t) => {
                const TechIcon = TECH_ICON_MAP[tag];
                return (
                  <li
                    key={tag}
                    style={staggerStyle(t)}
                    className={cn(
                      "reveal-item inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs",
                      isNow
                        ? "border-accent/30 bg-accent-light text-accent"
                        : "border-border bg-surface-muted text-primary"
                    )}
                  >
                    {TechIcon && <TechIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    {tag}
                  </li>
                );
              })}
            </ul>
          )}

          {item.href && (
            <Link
              href={item.href}
              className="group relative mt-3 -mb-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-medium text-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              See the project
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </article>
      </Reveal>
    </li>
  );
}
