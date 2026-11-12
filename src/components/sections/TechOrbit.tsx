import React from "react";
import { Cctv, CodeXml, EthernetPort } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollRotate } from "@/components/ui/ScrollRotate";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { sampleSkills } from "@/data/portfolio";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   TechOrbit — tech pills circling an emblem, turned by scrolling
   ========================================================================
   - Centre: "from code to cables and cameras" — a monitor showing </>,
     wired to a network port and a security camera (see OrbitCore)
   - Around it: pills (logo + name) in the Hero's floating-badge style
   - The ring turns as you scroll (ScrollRotate sets --orbit-angle):
     scroll down = forward, up = back, stop = still; pills stay upright
   - ORBIT_SKILLS picks which tools ride the ring (full pills need room,
     so ~10 fit); every skill is still counted and listed beside it
   - Sized in cqw (% of the orbit's width), so it scales evenly; on phones
     the orbit uses the full screen width for room
   - Reduced motion: no turning
   ======================================================================== */

/** Tools shown on the ring (any from sampleSkills); unknown names are skipped.
    Order matters on small phones: long names sit next to short ones. */
const ORBIT_SKILLS = ["C++", "Python", "React", "Next.js", "Docker", "Figma", "CCTV", "Networking", "Git", "JavaScript"];

const RING_RADIUS = 36; // cqw (leaves room for the longest pill at the sides)

function Pill({ skill, angle }: { skill: string; angle: number }) {
  const Icon = TECH_ICON_MAP[skill];
  return (
    <li
      // A zero-size point on the ring; the pill is centred on it
      className="absolute left-1/2 top-1/2 h-0 w-0"
      style={{ transform: `rotate(${angle}deg) translateX(${RING_RADIUS}cqw) rotate(${-angle}deg)` }}
    >
      {/* Turns back by the ring's angle, so the pill stays upright */}
      <div className="orbit-turn absolute left-0 top-0 h-0 w-0" style={{ transform: "rotate(calc(var(--orbit-angle, 0deg) * -1))" }}>
        <span className="absolute left-0 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-[1.4cqw] whitespace-nowrap rounded-full border border-border bg-surface px-[2.2cqw] py-[1.4cqw] font-mono text-[max(10px,2.5cqw)] text-primary shadow-md @max-[380px]:gap-[0.9cqw] @max-[380px]:px-[1.6cqw]">
          {Icon && <Icon className="h-[max(13px,3cqw)] w-[max(13px,3cqw)] shrink-0 text-accent" aria-hidden="true" />}
          {skill}
        </span>
      </div>
    </li>
  );
}

/* Round node at the end of a cable (same look as the pills) */
const NODE =
  "absolute flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full border border-border bg-surface text-accent shadow-md";
const NODE_ICON = "h-[max(14px,4.6cqw)] w-[max(14px,4.6cqw)]";

/** The centre: a monitor showing </>, wired to a network port and a CCTV camera (decorative) */
function OrbitCore() {
  return (
    <div
      aria-hidden="true"
      className="absolute left-1/2 top-1/2 h-[38cqw] w-[38cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-surface shadow-lg"
    >
      {/* Tinted field inside the rim */}
      <div className="absolute inset-[1.4cqw] rounded-full bg-accent-light" />

      {/* Stage: 30cqw square, so 1 SVG unit = 1cqw */}
      <div className="absolute left-1/2 top-1/2 h-[30cqw] w-[30cqw] -translate-x-1/2 -translate-y-1/2">
        {/* Cable: down from the monitor, then out to both nodes */}
        <svg
          viewBox="0 0 30 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.55"
          strokeLinecap="round"
          className="absolute inset-0 h-full w-full text-accent"
        >
          <path d="M15 15v2M7.5 19v-.5A1.5 1.5 0 0 1 9 17h12a1.5 1.5 0 0 1 1.5 1.5v.5" />
        </svg>

        {/* Monitor: bezel + gradient screen */}
        <div className="absolute left-[5cqw] top-[1.5cqw] h-[13.5cqw] w-[20cqw] rounded-[3.4cqw] border border-border bg-surface p-[1.1cqw] shadow-md">
          <div className="flex h-full items-center justify-center rounded-[2.3cqw] bg-linear-to-br from-accent to-indigo-500 text-on-accent">
            <CodeXml className="h-[7.5cqw] w-[7.5cqw]" strokeWidth={2.5} />
          </div>
        </div>

        {/* Cables: network port */}
        <span className={`${NODE} left-[3cqw] top-[19cqw]`}>
          <EthernetPort className={NODE_ICON} />
        </span>

        {/* Cameras: CCTV */}
        <span className={`${NODE} left-[18cqw] top-[19cqw]`}>
          <Cctv className={NODE_ICON} />
        </span>
      </div>
    </div>
  );
}

export const TechOrbit: React.FC<{ className?: string }> = ({ className }) => {
  const skills = [...new Set(sampleSkills.flatMap((group) => group.skills))];
  const ring = ORBIT_SKILLS.filter((skill) => skills.includes(skill));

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
          <ScrollRotate
            turns={1}
            className="@container relative -mx-4 aspect-square w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-[560px]"
          >
            {/* Glow */}
            <div aria-hidden="true" className="absolute inset-[12%] -z-10 rounded-full bg-glow opacity-90" />

            {/* Ring line */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border"
              style={{ width: `${RING_RADIUS * 2}cqw`, height: `${RING_RADIUS * 2}cqw` }}
            />

            {/* Centre */}
            <OrbitCore />

            {/* Ring of pills, turned by scrolling */}
            <ul
              aria-label="Main technologies I use"
              className="orbit-turn absolute inset-0"
              style={{ transform: "rotate(var(--orbit-angle, 0deg))" }}
            >
              {ring.map((skill, i) => (
                <Pill key={skill} skill={skill} angle={(360 / ring.length) * i - 90} />
              ))}
            </ul>
          </ScrollRotate>
        </div>
      </Container>
    </section>
  );
};
