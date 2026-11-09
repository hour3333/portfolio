"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   ThemeToggle — switches between light and dark
   ========================================================================
   The current theme lives on <html data-theme>, set before first paint by
   the inline script in layout.tsx. The icons swap purely with CSS
   (`dark:` variant), so there is no React state to get out of sync and
   no hydration mismatch.
   ======================================================================== */

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable (private mode etc.) — theme still applies for this visit
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-lg text-secondary transition-colors duration-200 hover:bg-surface-muted hover:text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" strokeWidth={1.75} aria-hidden="true" />
      <Moon className="block h-[18px] w-[18px] dark:hidden" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
};
