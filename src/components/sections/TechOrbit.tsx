import React from "react";
import { Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { sampleSkills } from "@/data/portfolio";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   TechOrbit — your tech logos, with names, running around a circle
   ========================================================================
   - Built from sampleSkills (data/portfolio.ts): add a skill, it joins
   - Each tool is a pill (logo + name) that always stays upright
   - Two rings turning slowly in opposite directions: short names on the
     inner ring, longer ones on the outer ring, so pills never collide
   - Hover the orbit to pause it
   - Sized in cqw (% of the orbit's width), so it scales evenly; on phones
     the orbit uses the full screen width for room
   - Reduced motion: no turning (global rule in globals.css)
   How a pill is placed: rotate(angle) → move out by the ring radius →
   rotate back, so it sits on the ring facing upright.
   ======================================================================== */

/** Shorter names for the orbit, where space is tight */
const SHORT_NAME: Record<string, string> = {
  "Visual Studio Code": "VS Code",
  Networking: "Network",
};

interface Ring {
  radius: number; // cqw, from the centre
  speed: "orbit-slow" | "orbit-slower";
  reverse?: boolean;
  skills: string[];
}

function Pill({ skill, angle, ring }: { skill: string; angle: number; ring: Ring }) {
  const Icon = TECH_ICON_MAP[skill];
  return (
    <li
      // A zero-size point on the ring; the pill is centred on it
      className="absolute left-1/2 top-1/2 h-0 w-0"
      style={{ transform: `rotate(${angle}deg) translateX(${ring.radius}cqw) rotate(${-angle}deg)` }}
    >
      {/* Counter-spin around the point: undoes the ring's turn so the pill stays upright */}
      <div className={cn("orbit-spin absolute left-0 top-0 h-0 w-0", ring.speed, !ring.reverse && "orbit-reverse")}>
        <div className="absolute left-0 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-[1cqw] whitespace-nowrap rounded-full border border-border bg-surface py-[0.9cqw] pl-[1.3cqw] pr-[1.8cqw] font-mono text-[max(10px,2.2cqw)] text-primary shadow-md transition-colors duration-200 hover:border-accent/60">
          {Icon && <Icon className="h-[max(12px,2.6cqw)] w-[max(12px,2.6cqw)] shrink-0 text-accent" aria-hidden="true" />}
          {SHORT_NAME[skill] ?? skill}
        </div>
      </div>
    </li>
  );
}

export const TechOrbit: React.FC<{ className?: string }> = ({ className }) => {
  const skills = [...new Set(sampleSkills.flatMap((group) => group.skills))];

  // Shortest names go on the small inner ring, the rest on the outer ring.
  // Within each ring, keep the original order so related tools sit together.
  const byLength = [...skills].sort((a, b) => (SHORT_NAME[a] ?? a).length - (SHORT_NAME[b] ?? b).length);
  const innerSet = new Set(byLength.slice(0, Math.round(skills.length * 0.42)));
  const rings: Ring[] = [
    { radius: 19, speed: "orbit-slow", reverse: true, skills: skills.filter((s) => innerSet.has(s)) },
    { radius: 38, speed: "orbit-slower", skills: skills.filter((s) => !innerSet.has(s)) },
  ];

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

          {/* ── Orbit (full width on phones, for room) ── */}
          <div className="orbit @container relative -mx-4 aspect-square w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-[560px]">
            {/* Glow */}
            <div aria-hidden="true" className="absolute inset-[12%] -z-10 rounded-full bg-glow opacity-80" />

            {/* Ring lines */}
            {rings.map((ring) => (
              <div
                key={ring.radius}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border"
                style={{ width: `${ring.radius * 2}cqw`, height: `${ring.radius * 2}cqw` }}
              />
            ))}

            {/* Centre */}
            <div className="absolute left-1/2 top-1/2 flex h-[19cqw] w-[19cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-linear-to-br from-accent to-indigo-500 text-white shadow-xl ring-[1.4cqw] ring-accent/15">
              <Code2 className="h-[5.5cqw] w-[5.5cqw]" aria-hidden="true" />
              <span className="mt-[0.3cqw] text-[4.4cqw] font-semibold leading-none tabular-nums">{skills.length}</span>
              <span className="mt-[0.5cqw] font-mono text-[max(8px,1.8cqw)] uppercase tracking-[0.14em] text-white/85">
                tools
              </span>
            </div>

            {/* Turning rings of named logos */}
            {rings.map((ring) => (
              <ul
                key={ring.radius}
                aria-label={ring.reverse ? "Technologies I use" : "More technologies I use"}
                className={cn("orbit-spin absolute inset-0", ring.speed, ring.reverse && "orbit-reverse")}
              >
                {ring.skills.map((skill, i) => (
                  <Pill key={skill} skill={skill} angle={(360 / ring.skills.length) * i - 90} ring={ring} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
