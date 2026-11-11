"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, RotateCw, Zap } from "lucide-react";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { IdCard, type IdCardProps } from "@/components/ui/IdCard";
import { cn } from "@/lib/utils";

/* ========================================================================
   ProfilePortrait — tilted stack of photo cards
   ========================================================================
   - Front: framed photo card (tilted -3°) with name, handle and role
   - Behind: a blue gradient card and a dotted card, tilted the other way
   - Hover: front card straightens and lifts, back cards fan out
   - Up to three tech badges floating around the stack (decorative)
   - Optional "Currently building" card linking to a project
   - If the photo is missing or fails to load, shows initials instead
   - Optional `idCard`: click the card (or the button below it) to flip it
     over in 3D and show an ID badge on the back (see IdCard)
   ======================================================================== */

export interface ProfilePortraitProps {
  src: string;
  alt: string;
  name: string;
  title?: string;
  /** Short handle shown as "@handle", e.g. a nickname */
  handle?: string;
  /** Tech names shown as floating badges (max 3, see TECH_ICON_MAP) */
  badges?: string[];
  /** Shown under the photo, e.g. the project you're working on now */
  building?: { title: string; href: string };
  /** Back of the card: an ID badge (photo and name are filled in from above) */
  idCard?: Omit<IdCardProps, "photo" | "name">;
  priority?: boolean;
  className?: string;
}

/* Badge positions around the stack, in order */
const BADGE_POSITIONS = [
  "top-[5%] -left-7 sm:-left-10",
  "top-[36%] -right-8 sm:-right-12",
  "bottom-[24%] -left-6 sm:-left-10",
];
const BADGE_DELAYS = ["0s", "-2s", "-4s"];

/* Shared motion for the cards */
const CARD_MOTION = "transition-transform duration-500 ease-out-expo";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join("");
}

export const ProfilePortrait: React.FC<ProfilePortraitProps> = ({
  src,
  alt,
  name,
  title,
  handle,
  badges = ["C++", "Python", "React"],
  building,
  idCard,
  priority = false,
  className,
}) => {
  const [failed, setFailed] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const toggleFlip = () => setFlipped((f) => !f);

  /** The photo (or initials if it can't load), filling its parent */
  const renderPhoto = (opts: { sizes: string; priority?: boolean; initialsClass: string }) =>
    !failed ? (
      <Image
        src={src}
        alt={alt}
        fill
        priority={opts.priority}
        // Photo pasted as a web link (https://…): load it straight from
        // that site, so any host works without next.config remotePatterns.
        unoptimized={/^https?:\/\//.test(src)}
        sizes={opts.sizes}
        onError={() => setFailed(true)}
        className="object-cover object-[50%_20%]"
      />
    ) : (
      <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center bg-dots">
        <span className={cn("font-semibold tracking-tight text-primary", opts.initialsClass)}>{getInitials(name)}</span>
      </div>
    );

  return (
    <figure className={cn("mx-auto w-full max-w-[230px] sm:max-w-[300px] lg:max-w-[340px]", className)}>
      <div className="group relative aspect-[4/5]">
        {/* Glow */}
        <div aria-hidden="true" className="absolute -inset-12 -z-10 bg-glow" />

        {/* Back card: dotted */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-3xl border border-border bg-surface bg-dots shadow-sm",
            "translate-x-3 rotate-[9deg] group-hover:translate-x-7 group-hover:rotate-[13deg]",
            CARD_MOTION
          )}
        />

        {/* Back card: accent gradient */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-3xl bg-linear-to-br from-accent to-indigo-500 shadow-md",
            "translate-x-1 rotate-[4deg] group-hover:translate-x-3 group-hover:rotate-[6deg]",
            CARD_MOTION
          )}
        />

        {/* Front card: tilts like before; inside, a 3D flipper with the photo
            card on the front and the ID card (if any) on the back */}
        <div
          className={cn(
            "relative h-full perspective-[1400px]",
            "-rotate-3 group-hover:-translate-y-1.5 group-hover:rotate-0",
            CARD_MOTION
          )}
        >
          <div
            onClick={idCard ? toggleFlip : undefined}
            className={cn(
              "relative h-full transform-3d transition-transform duration-700 ease-out-expo motion-reduce:transition-none",
              idCard && "cursor-pointer",
              flipped && "rotate-y-180"
            )}
          >
            {/* Front face: framed photo + caption */}
            <div
              aria-hidden={flipped || undefined}
              inert={flipped}
              className="absolute inset-0 flex flex-col rounded-3xl border border-border bg-surface p-3 shadow-lg backface-hidden"
            >
              <div className="relative flex-1 overflow-hidden rounded-2xl bg-surface-muted">
                {renderPhoto({ sizes: "(max-width: 640px) 230px, 340px", priority, initialsClass: "text-5xl" })}
                {/* Hairline so a white photo background doesn't melt into the frame */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10 dark:ring-white/10" />
              </div>

              <div className="flex items-center justify-between gap-3 px-1.5 pb-1 pt-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold tracking-tight text-primary">{name}</p>
                  {(handle || title) && (
                    <p className="truncate font-mono text-xs text-secondary">
                      {handle && <span className="text-accent">@{handle.toLowerCase()}</span>}
                      {/* Role is already under the name in the hero text; skip it on narrow cards */}
                      {title && (
                        <span className={cn(handle && "hidden sm:inline")}>
                          {handle && " · "}
                          {title}
                        </span>
                      )}
                    </p>
                  )}
                </div>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-success ring-4 ring-success/20" title="Online" aria-hidden="true" />
              </div>
            </div>

            {/* Back face: ID card */}
            {idCard && (
              <div
                aria-hidden={!flipped || undefined}
                inert={!flipped}
                className="absolute inset-0 rotate-y-180 backface-hidden"
              >
                <IdCard
                  {...idCard}
                  name={name}
                  photo={renderPhoto({ sizes: "(max-width: 640px) 70px, 105px", initialsClass: "text-2xl" })}
                />
              </div>
            )}
          </div>
        </div>

        {/* Floating tech badges (decorative — skills are listed in About) */}
        {badges.slice(0, 3).map((tech, i) => {
          const Icon = TECH_ICON_MAP[tech];
          return (
            <span
              key={tech}
              aria-hidden="true"
              style={{ animationDelay: BADGE_DELAYS[i] }}
              className={cn(
                "absolute z-10 inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 font-mono text-[11px] sm:px-3 sm:py-1.5 text-primary shadow-md animate-float transition-opacity duration-300",
                BADGE_POSITIONS[i],
                // The ID card lists skills itself; hide the badges so they don't cover it
                flipped && "pointer-events-none opacity-0"
              )}
            >
              {Icon && <Icon className="h-3.5 w-3.5 text-accent" />}
              {tech}
            </span>
          );
        })}
      </div>

      {/* Flip button (the card itself is clickable too; this one works with keyboard and screen readers) */}
      {idCard && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={toggleFlip}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border bg-surface/70 px-4 font-mono text-xs text-secondary transition-colors duration-200 hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RotateCw
              className={cn("h-3.5 w-3.5 transition-transform duration-500", flipped && "rotate-180")}
              aria-hidden="true"
            />
            {flipped ? "Show my photo" : "Flip to see my ID card"}
          </button>
        </div>
      )}

      {/* Currently building */}
      {building && (
        <figcaption className="mt-12 flex justify-center">
          <a
            href={building.href}
            className="group inline-flex items-center gap-3 rounded-2xl border border-border bg-surface py-2.5 pl-2.5 pr-4 shadow-md transition-colors duration-200 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
              <Zap className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-left">
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                Currently building
              </span>
              <span className="block text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                {building.title}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-secondary transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
          </a>
        </figcaption>
      )}
    </figure>
  );
};
