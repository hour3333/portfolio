import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollRotate } from "@/components/ui/ScrollRotate";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { siteConfig, sampleSkills } from "@/data/portfolio";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   TechOrbit — tech pills circling a photo card, turned by scrolling
   ========================================================================
   - Centre: a photo card in the same style as the Hero (tilted frame,
     gradient + dotted cards behind, name, @handle, online dot)
   - Around it: pills (logo + name) in the Hero's floating-badge style
   - The ring turns as you scroll (ScrollRotate sets --orbit-angle):
     scroll down = forward, up = back, stop = still; pills stay upright
   - ORBIT_SKILLS picks which tools ride the ring (full pills need room,
     so ~10 fit); every skill is still counted and listed beside it
   - Sized in cqw (% of the orbit's width), so it scales evenly; on phones
     the orbit uses the full screen width for room
   - Reduced motion: no turning
   ======================================================================== */

/** Tools shown on the ring (any from sampleSkills); unknown names are skipped */
const ORBIT_SKILLS = ["C++", "Python", "React", "Next.js", "JavaScript", "Docker", "Git", "Networking", "CCTV", "Figma"];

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
        <span className="absolute left-0 top-0 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-[1.4cqw] whitespace-nowrap rounded-full border border-border bg-surface px-[2.2cqw] py-[1.4cqw] font-mono text-[max(10px,2.5cqw)] text-primary shadow-md">
          {Icon && <Icon className="h-[max(13px,3cqw)] w-[max(13px,3cqw)] shrink-0 text-accent" aria-hidden="true" />}
          {skill}
        </span>
      </div>
    </li>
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

            {/* Centre: photo card in the Hero's style */}
            <div className="absolute left-1/2 top-1/2 aspect-[4/5] w-[32cqw] -translate-x-1/2 -translate-y-1/2">
              {/* Dotted card behind */}
              <div aria-hidden="true" className="absolute inset-0 translate-x-[1.6cqw] rotate-[9deg] rounded-[4.5cqw] border border-border bg-surface bg-dots shadow-sm" />
              {/* Gradient card behind */}
              <div aria-hidden="true" className="absolute inset-0 translate-x-[0.6cqw] rotate-[4deg] rounded-[4.5cqw] bg-linear-to-br from-accent to-indigo-500 shadow-md" />
              {/* Front card */}
              <div className="relative flex h-full -rotate-3 flex-col rounded-[4.5cqw] border border-border bg-surface p-[1.6cqw] shadow-lg">
                <div className="relative flex-1 overflow-hidden rounded-[3.2cqw] bg-surface-muted">
                  <Image
                    src={siteConfig.photo.src}
                    alt={siteConfig.photo.alt}
                    fill
                    unoptimized={/^https?:\/\//.test(siteConfig.photo.src)}
                    sizes="(max-width: 640px) 140px, 200px"
                    className="object-cover object-[50%_20%]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[3.2cqw] ring-1 ring-inset ring-black/10 dark:ring-white/10" />
                </div>
                <div className="flex items-center justify-between gap-[1.4cqw] px-[0.8cqw] pb-[0.4cqw] pt-[1.6cqw]">
                  <div className="min-w-0">
                    <p className="truncate text-[max(10px,2.3cqw)] font-semibold tracking-tight text-primary">{siteConfig.name}</p>
                    {siteConfig.nickname && (
                      <p className="truncate font-mono text-[max(9px,1.9cqw)] text-accent">@{siteConfig.nickname.toLowerCase()}</p>
                    )}
                  </div>
                  <span aria-hidden="true" className="h-[1.6cqw] w-[1.6cqw] shrink-0 rounded-full bg-success ring-[0.8cqw] ring-success/20" />
                </div>
              </div>
            </div>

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
