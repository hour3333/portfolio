"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import {
  Code2,
  Compass,
  Cpu,
  Target,
  Sparkles,
} from "lucide-react";

/* ========================================================================
   About Section Component
   ========================================================================
   Design: Clean Editorial Layout
   - Section heading: "A Little About Me"
   - Personal introduction
   - Passion for technology & computing
   - Programming & modern web development focus
   - Personal interests & creative curiosities
   - Future goals & aspirations
   - Minimal image usage with thin borders and subtle captions
   - No education section (as requested)
   ======================================================================== */

export interface FocusArea {
  title: string;
  description: string;
  icon?: React.ElementType;
}

export interface AboutProps {
  heading?: string;
  badgeText?: string;
  introParagraphs?: string[];
  passionParagraph?: string;
  webDevParagraph?: string;
  goalsParagraph?: string;
  interests?: string[];
  focusAreas?: FocusArea[];
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
  className?: string;
}

const DEFAULT_FOCUS_AREAS: FocusArea[] = [
  {
    title: "Software Craftsmanship",
    description: "Writing clean, type-safe, maintainable TypeScript & React code with sound architectural patterns.",
    icon: Code2,
  },
  {
    title: "Systems & Architecture",
    description: "Understanding how computers work under the hood — from networks and protocols to modern runtimes.",
    icon: Cpu,
  },
  {
    title: "UI/UX & Accessibility",
    description: "Refining micro-interactions, responsive typography, semantic markup, and zero-clutter layouts.",
    icon: Compass,
  },
];

const DEFAULT_INTERESTS = [
  "Web Standards",
  "Design Systems",
  "TypeScript",
  "Open Source",
  "Minimalist Architecture",
  "Tech History",
  "Mechanical Keyboards",
  "Reading Non-Fiction",
];

const DEFAULT_IMAGE = {
  src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
  alt: "Clean minimalist desk setup with modern laptop, code editor, and natural light",
  caption: "Workspace & digital lab — where ideas become software.",
};

export const About: React.FC<AboutProps> = ({
  heading = "A Little About Me",
  badgeText = "Introduction",
  introParagraphs = [
    "I'm a curious student and developer who discovered early on that code is one of the most powerful mediums for creative expression and problem-solving.",
    "What began as tinkering with simple web pages quickly turned into a deep obsession with how software is designed, engineered, and experienced by real people.",
  ],
  passionParagraph = "Technology has always fascinated me because it's fundamentally about human empowerment. I love taking complex, abstract problems and breaking them down into elegant, modular solutions that make everyday digital life simpler, faster, and more delightful.",
  webDevParagraph = "In web development, I gravitate toward modern ecosystems like Next.js, React, and TypeScript. I care deeply about performance budgets, responsive typography, intuitive user interfaces, and the small details that make software feel thoughtful and cohesive.",
  goalsParagraph = "Looking ahead, my goal is to continue mastering full-stack web engineering, contribute to impactful open-source projects, and build digital tools that blend technical rigor with human-centered aesthetics.",
  interests = DEFAULT_INTERESTS,
  focusAreas = DEFAULT_FOCUS_AREAS,
  image = DEFAULT_IMAGE,
  className,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-label="About Me"
      className={cn("py-20 md:py-28 border-t border-border bg-background", className)}
    >
      <Container>
        {/* ── Section Header ── */}
        <div className="mb-14 sm:mb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-white text-xs font-mono text-secondary mb-4 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>{badgeText}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold tracking-tight text-primary">
            {heading}
          </h2>
        </div>

        {/* ── Editorial Two-Column Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* ── Left Column: Editorial Narrative (7 cols) ── */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            {/* Personal Introduction */}
            <div className="space-y-4">
              <h3 className="font-sans font-bold text-lg sm:text-xl text-primary flex items-center gap-2">
                <span>The Story So Far</span>
              </h3>
              {introParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-mono text-secondary text-sm sm:text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Passion for Technology */}
            <div className="space-y-3 pt-2 border-t border-border/60">
              <h3 className="font-sans font-bold text-lg sm:text-xl text-primary">
                Why Technology Inspires Me
              </h3>
              <p className="font-mono text-secondary text-sm sm:text-base leading-relaxed">
                {passionParagraph}
              </p>
            </div>

            {/* Programming & Web Development Interest */}
            <div className="space-y-3 pt-2 border-t border-border/60">
              <h3 className="font-sans font-bold text-lg sm:text-xl text-primary">
                Programming &amp; Web Craft
              </h3>
              <p className="font-mono text-secondary text-sm sm:text-base leading-relaxed">
                {webDevParagraph}
              </p>
            </div>

            {/* Future Goals */}
            <div className="space-y-3 pt-2 border-t border-border/60">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-accent" />
                <h3 className="font-sans font-bold text-lg sm:text-xl text-primary">
                  Where I&apos;m Headed
                </h3>
              </div>
              <p className="font-mono text-secondary text-sm sm:text-base leading-relaxed">
                {goalsParagraph}
              </p>
            </div>

            {/* Editorial Highlight Quote Box */}
            <div className="p-5 rounded-xl border border-border bg-white shadow-xs">
              <p className="font-mono text-xs sm:text-sm text-primary italic leading-relaxed">
                &ldquo;Simplicity is about subtracting the obvious and adding the meaningful.&rdquo;
              </p>
              <span className="block mt-2 font-mono text-[11px] text-secondary">
                — John Maeda, The Laws of Simplicity
              </span>
            </div>
          </div>

          {/* ── Right Column: Editorial Visual & Structured Detail (5 cols) ── */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            {/* Minimal Editorial Image Frame */}
            <div className="flex flex-col space-y-2.5">
              <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-white shadow-xs group">
                {!imageError ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    onError={() => setImageError(true)}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-surface-muted p-4 text-center font-mono text-xs text-secondary">
                    {image.alt}
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/[0.04]" />
              </div>
              {image.caption && (
                <p className="font-mono text-xs text-secondary/80 px-1">
                  {image.caption}
                </p>
              )}
            </div>

            {/* Core Focus Areas */}
            <div className="p-5 sm:p-6 rounded-xl border border-border bg-white shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <h4 className="font-sans font-bold text-sm text-primary tracking-tight">
                  Core Focus Areas
                </h4>
                <Sparkles className="h-4 w-4 text-accent" />
              </div>

              <div className="space-y-4">
                {focusAreas.map((area, idx) => {
                  const Icon = area.icon || Code2;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-surface-muted text-accent border border-border mt-0.5 shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h5 className="font-sans font-bold text-xs text-primary">
                          {area.title}
                        </h5>
                        <p className="font-mono text-xs text-secondary leading-relaxed">
                          {area.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interests & Curiosities */}
            <div className="p-5 sm:p-6 rounded-xl border border-border bg-white shadow-xs space-y-3">
              <h4 className="font-sans font-bold text-sm text-primary tracking-tight">
                Interests &amp; Curiosities
              </h4>
              <p className="font-mono text-xs text-secondary">
                Things I read about, tinker with, and enjoy exploring outside of daily coursework:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {interests.map((interest, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="text-[11px] font-mono hover:border-accent/40 transition-colors"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
