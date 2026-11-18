import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CircuitBoard } from "@/components/ui/CircuitBoard";
import { sampleSkills } from "@/data/portfolio";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   TechStack — "Tools I Work With": text + categories, and the stack drawn
   as a circuit board (ui/CircuitBoard.tsx)
   ========================================================================
   - Left: heading, how many tools / areas, a chip per category with its
     count (all from sampleSkills in src/data/portfolio.ts)
   - Right: the circuit board; full screen width on phones for room
   ======================================================================== */

export const TechStack: React.FC<{ className?: string }> = ({ className }) => {
  const skills = [...new Set(sampleSkills.flatMap((group) => group.skills))];

  return (
    <section aria-label="Tech stack" className={cn("overflow-x-clip py-12 sm:py-20", className)}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* ── Text ── */}
          <Reveal group>
            <SectionHeader
              label="Stack"
              title="Tools I Work With"
              subtitle={`${skills.length} tools across ${sampleSkills.length} areas, from code to cables and cameras.`}
              className="mb-6 sm:mb-8"
            />
            <ul className="flex flex-wrap gap-2">
              {sampleSkills.map((group, i) => (
                <li
                  key={group.category}
                  style={staggerStyle(i + 3)}
                  className="reveal-item inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-secondary"
                >
                  {group.category}
                  <span className="rounded-full bg-accent-light px-1.5 font-mono text-xs text-accent">
                    {group.skills.length}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* ── Circuit board (edge to edge on phones, for room) ── */}
          <CircuitBoard className="-mx-4 w-[calc(100%+2rem)] rounded-none border-x-0 sm:mx-auto sm:w-full sm:max-w-[560px] sm:rounded-[5cqw] sm:border-x" />
        </div>
      </Container>
    </section>
  );
};
