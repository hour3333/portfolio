import React from "react";
import { cn, staggerStyle } from "@/lib/utils";

/* ========================================================================
   SectionHeader — small mono label ("01 — About") + heading + subtitle
   ======================================================================== */

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Section number, e.g. "01" */
  index?: string;
  /** Short mono label shown above the title, e.g. "About" */
  label?: string;
  className?: string;
  align?: "left" | "center";
  /** Heading level: "h2" in homepage sections, "h1" when it's the page's main title */
  titleAs?: "h1" | "h2";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  index,
  label,
  className,
  align = "left",
  titleAs: Title = "h2",
}) => {
  const centered = align === "center";

  return (
    <div className={cn("max-w-2xl mb-8 sm:mb-14", centered && "mx-auto text-center", className)}>
      {label && (
        <p
          style={staggerStyle(0)}
          className={cn(
            "reveal-item mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent",
            centered && "justify-center"
          )}
        >
          {index && <span>{index}</span>}
          {/* Draws itself when the heading scrolls in (.section-line in globals.css) */}
          <span
            aria-hidden="true"
            className={cn(
              "section-line h-px w-10 bg-linear-to-r from-accent to-indigo-500/40",
              centered ? "origin-center" : "origin-left"
            )}
          />
          <span>{label}</span>
        </p>
      )}
      <Title style={staggerStyle(1)} className="reveal-item text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.1] text-primary">
        {title}
      </Title>
      {subtitle && (
        <p
          style={staggerStyle(2)}
          className={cn(
            "reveal-item mt-4 text-base sm:text-lg text-secondary leading-relaxed",
            centered && "max-w-xl mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
