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

   Switching uses the View Transitions API: the new theme spreads out in a
   circle from the button. Browsers without it, and visitors who prefer
   reduced motion, get the plain instant switch.
   ======================================================================== */

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    const apply = () => {
      root.setAttribute("data-theme", next);
      root.style.colorScheme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Storage unavailable (private mode etc.) — theme still applies for this visit
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    // Circle grows from the button's centre until it covers the farthest corner
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {
        // Transition skipped (e.g. tab hidden): the theme is already applied
      });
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
