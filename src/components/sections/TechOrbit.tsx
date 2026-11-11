import React from "react";
import { Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { sampleSkills } from "@/data/portfolio";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   TechOrbit — your tech logos travelling around a circle
   ========================================================================
   - Built from sampleSkills (data/portfolio.ts): add a skill, it joins
   - Two rings spinning in opposite directions around a glowing centre
   - Each logo counter-spins, so it always stays upright
   - Hover a logo for its name; hover the orbit to pause it
   - Sized in cqw (% of the orbit's width), so it scales evenly on phones
   - Reduced motion: no spinning (global rule in globals.css)
   How a logo is placed: rotate(angle) → move out by the ring radius →
   rotate back, so it sits on the ring facing upright.
   ======================================================================== */

interface Ring {
  radius: number; // cqw, from the centre
  size: number; // logo circle size, cqw
  speed: "orbit-slow" | "orbit-slower";
  reverse?: boolean;
  skills: string[];
}

function Logo({ skill, angle, ring }: { skill: string; angle: number; ring: Ring }) {
  const Icon = TECH_ICON_MAP[skill];
  return (
    <li
      className="absolute left-1/2 top-1/2 hover:z-20"
      style={{
        width: `${ring.size}cqw`,
        height: `${ring.size}cqw`,
        margin: `-${ring.size / 2}cqw 0 0 -${ring.size / 2}cqw`,
        transform: `rotate(${angle}deg) translateX(${ring.radius}cqw) rotate(${-angle}deg)`,
      }}
    >
      {/* Counter-spin: undoes the ring's rotation so the logo stays upright */}
      <div className={cn("orbit-spin group/logo relative h-full w-full", ring.speed, !ring.reverse && "orbit-reverse")}>
        <div className="flex h-full w-full items-center justify-center rounded-full border border-border bg-surface text-accent shadow-md transition-all duration-200 group-hover/logo:scale-110 group-hover/logo:border-accent/60 group-hover/logo:shadow-lg">
          {Icon ? (
            <Icon className="h-[45%] w-[45%]" aria-hidden="true" />
          ) : (
            <span className="font-mono text-[2.4cqw] font-semibold">{skill.slice(0, 2)}</span>
          )}
        </div>
        {/* Name on hover */}
        <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-primary opacity-0 shadow-sm transition-opacity duration-200 group-hover/logo:opacity-100">
          {skill}
        </span>
      </div>
    </li>
  );
}

export const TechOrbit: React.FC<{ className?: string }> = ({ className }) => {
  const skills = [...new Set(sampleSkills.flatMap((group) => group.skills))];
  // Fewer logos on the small inner ring, the rest on the big outer ring
  const innerCount = Math.min(7, Math.floor(skills.length * 0.4));
  const rings: Ring[] = [
    { radius: 26, size: 10, speed: "orbit-slow", reverse: true, skills: skills.slice(0, innerCount) },
    { radius: 43, size: 11, speed: "orbit-slower", skills: skills.slice(innerCount) },
  ];

  return (
    <section aria-label="Tech stack" className={cn("py-12 sm:py-20", className)}>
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

          {/* ── Orbit ── */}
          <div className="orbit @container relative mx-auto aspect-square w-full max-w-[520px]">
            {/* Glow */}
            <div aria-hidden="true" className="absolute inset-[10%] -z-10 rounded-full bg-glow opacity-80" />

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
            <div className="absolute left-1/2 top-1/2 flex h-[24cqw] w-[24cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-linear-to-br from-accent to-indigo-500 text-white shadow-xl ring-[1.6cqw] ring-accent/15">
              <Code2 className="h-[7cqw] w-[7cqw]" aria-hidden="true" />
              <span className="mt-[0.5cqw] text-[5cqw] font-semibold leading-none tabular-nums">{skills.length}</span>
              <span className="mt-[0.6cqw] font-mono text-[2.2cqw] uppercase tracking-[0.14em] text-white/85">tools</span>
            </div>

            {/* Spinning rings of logos */}
            {rings.map((ring) => (
              <ul
                key={ring.radius}
                aria-label={ring.reverse ? "Technologies I use" : undefined}
                className={cn("orbit-spin absolute inset-0", ring.speed, ring.reverse && "orbit-reverse")}
              >
                {ring.skills.map((skill, i) => (
                  <Logo key={skill} skill={skill} angle={(360 / ring.skills.length) * i - 90} ring={ring} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
