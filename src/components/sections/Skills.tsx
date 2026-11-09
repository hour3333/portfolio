"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { sampleSkills } from "@/data/portfolio";
import { SkillGroup } from "@/types";
import { cn } from "@/lib/utils";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import {
  Layout,
  Terminal,
  Layers,
  Palette,
  Wrench,
  Sparkles,
} from "lucide-react";

/* ========================================================================
   Skills Section Component
   ========================================================================
   Section heading: "What I Work With"
   Categories:
   - Frontend: HTML, CSS, JavaScript
   - Programming: Python, C, C++
   - Frameworks: React, Next.js
   - Design: Figma, Canva
   - Development Tools: Git, GitHub, Visual Studio Code
   
   Design principles:
   - Minimal technology cards with thin borders (#E5E5E5)
   - Simple technology tags with small icons
   - Clean typography (Inter Bold headings, Roboto Mono tags/body)
   - Subtle hover effects (no excessive animations)
   - Responsive grid
   - No invented proficiency percentages
   - Fully data-driven and easy to update
   ======================================================================== */

export interface SkillsProps {
  title?: string;
  subtitle?: string;
  badgeText?: string;
  skillGroups?: SkillGroup[];
  className?: string;
}

const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  Frontend: Layout,
  Programming: Terminal,
  Frameworks: Layers,
  Design: Palette,
  "Development Tools": Wrench,
};

export const Skills: React.FC<SkillsProps> = ({
  title = "What I Work With",
  subtitle = "Technologies, programming languages, and creative tools I use to bring ideas to life.",
  badgeText = "Tech Stack",
  skillGroups = sampleSkills,
  className,
}) => {
  return (
    <section
      id="skills"
      aria-label="Technologies and Skills"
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
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 font-mono text-secondary text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* ── Responsive Grid of Minimal Category Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => {
            const CategoryIcon = CATEGORY_ICON_MAP[group.category] || Sparkles;

            return (
              <Card
                key={group.category}
                className={cn(
                  "flex flex-col justify-between p-5 sm:p-7 rounded-xl border border-border bg-white shadow-xs transition-all duration-200 hover:border-accent/40 hover:shadow-sm group",
                  // Center the 4th and 5th items aesthetically on large screens if desired
                  index === 3 ? "lg:col-span-1" : "",
                  index === 4 ? "md:col-span-2 lg:col-span-2" : ""
                )}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-surface-muted text-accent border border-border group-hover:border-accent/30 transition-colors">
                        <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-sans font-bold text-base sm:text-lg text-primary tracking-tight">
                        {group.category}
                      </h3>
                    </div>
                    <Badge variant="outline" className="text-[11px] font-mono font-normal">
                      {group.skills.length} {group.skills.length === 1 ? "tool" : "tools"}
                    </Badge>
                  </div>

                  {/* Description */}
                  {group.description && (
                    <p className="mt-4 font-mono text-xs sm:text-sm text-secondary leading-relaxed">
                      {group.description}
                    </p>
                  )}
                </div>

                {/* Technology Tags with Small Icons */}
                <div className="pt-6">
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skillName) => {
                      const TechIcon = TECH_ICON_MAP[skillName];

                      return (
                        <div
                          key={skillName}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-surface-muted/60 text-xs font-mono text-primary transition-all duration-200 hover:bg-white hover:border-accent/50 hover:text-accent group/tag"
                        >
                          {TechIcon && (
                            <TechIcon
                              className="h-3.5 w-3.5 text-secondary group-hover/tag:text-accent transition-colors shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{skillName}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* ── Minimal Bottom Callout ── */}
        <div className="mt-12 p-5 rounded-xl border border-border bg-white shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <p className="font-mono text-xs sm:text-sm text-secondary">
              Always expanding my repertoire — currently deepening my knowledge in systems programming &amp; full-stack web architectures.
            </p>
          </div>
          <span className="font-mono text-xs text-secondary/70 shrink-0">
            Updated for 2026
          </span>
        </div>
      </Container>
    </section>
  );
};
