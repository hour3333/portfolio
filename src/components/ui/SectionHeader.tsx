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
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  index,
  label,
  className,
  align = "left",
}) => {
  const centered = align === "center";

  return (
    <div className={cn("max-w-2xl mb-12 sm:mb-14", centered && "mx-auto text-center", className)}>
      {label && (
        <p
          style={staggerStyle(0)}
          className={cn(
            "reveal-item mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent",
            centered && "justify-center"
          )}
        >
          {index && <span>{index}</span>}
          <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
          <span>{label}</span>
        </p>
      )}
      <h2 style={staggerStyle(1)} className="reveal-item text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.1] text-primary">
        {title}
      </h2>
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
