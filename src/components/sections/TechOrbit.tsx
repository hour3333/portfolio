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
   TechOrbit — your tech logos circling your photo, like planets
   ========================================================================
   - Built from sampleSkills (data/portfolio.ts): add a skill, it joins
   - One ring of round logos around your photo (siteConfig.photo)
   - The ring turns as you scroll (ScrollRotate sets --orbit-angle):
     scroll down = forward, up = back, stop = still
   - Each logo turns back by the same angle, so it always stays upright
   - Hover a logo for its name
   - Sized in cqw (% of the orbit's width), so it scales evenly; on phones
     the orbit uses the full screen width for room
   - Reduced motion: no turning
   How a logo is placed: rotate(angle) → move out by the ring radius →
   rotate back, so it sits on the ring facing upright.
   ======================================================================== */

const RING_RADIUS = 40; // cqw, centre of the ring
const LOGO_SIZE = 10.5; // cqw
const PHOTO_SIZE = 46; // cqw

function Logo({ skill, angle }: { skill: string; angle: number }) {
  const Icon = TECH_ICON_MAP[skill];
  return (
    <li
      className="absolute left-1/2 top-1/2 hover:z-20"
      style={{
        width: `${LOGO_SIZE}cqw`,
        height: `${LOGO_SIZE}cqw`,
        margin: `-${LOGO_SIZE / 2}cqw 0 0 -${LOGO_SIZE / 2}cqw`,
        transform: `rotate(${angle}deg) translateX(${RING_RADIUS}cqw) rotate(${-angle}deg)`,
      }}
    >
      {/* Counter-turn: undoes the ring's rotation so the logo stays upright */}
      <div className="orbit-turn group/logo relative h-full w-full" style={{ transform: "rotate(calc(var(--orbit-angle, 0deg) * -1))" }}>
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
          <ScrollRotate turns={1} className="@container relative -mx-4 aspect-square w-[calc(100%+2rem)] sm:mx-auto sm:w-full sm:max-w-[540px]">
            {/* Glow */}
            <div aria-hidden="true" className="absolute inset-[10%] -z-10 rounded-full bg-glow opacity-90" />

            {/* Ring line */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border"
              style={{ width: `${RING_RADIUS * 2}cqw`, height: `${RING_RADIUS * 2}cqw` }}
            />

            {/* Your photo, with a slowly turning gradient ring */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: `${PHOTO_SIZE}cqw`, height: `${PHOTO_SIZE}cqw` }}
            >
              <div
                aria-hidden="true"
                className="absolute -inset-[1.4cqw] rounded-full bg-[conic-gradient(from_0deg,var(--c-accent),#6366f1,transparent_60%,var(--c-accent))] animate-ring-spin"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full bg-surface-muted ring-[1cqw] ring-background">
                <Image
                  src={siteConfig.photo.src}
                  alt={siteConfig.photo.alt}
                  fill
                  unoptimized={/^https?:\/\//.test(siteConfig.photo.src)}
                  sizes="(max-width: 640px) 190px, 250px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </div>

            {/* Ring of logos, turned by scrolling */}
            <ul aria-label="Technologies I use" className="orbit-turn absolute inset-0" style={{ transform: "rotate(var(--orbit-angle, 0deg))" }}>
              {skills.map((skill, i) => (
                <Logo key={skill} skill={skill} angle={(360 / skills.length) * i - 90} />
              ))}
            </ul>
          </ScrollRotate>
        </div>
      </Container>
    </section>
  );
};
