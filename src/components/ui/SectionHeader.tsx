import React from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   SectionHeader — Reusable Section Title Pattern
   ========================================================================
   Provides consistent section title + subtitle layout across all pages.
   ======================================================================== */

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  className,
  align = "center",
}) => {
  return (
    <div
      className={cn(
        "max-w-2xl mb-12",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <h2 className="text-3xl font-sans font-bold tracking-tight text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 font-mono text-secondary text-sm leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
