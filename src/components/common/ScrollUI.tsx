"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   ScrollUI — reading progress bar + back-to-top button
   ========================================================================
   One scroll listener (once per frame) drives both:
     · a thin accent bar at the very top that fills as you scroll
     · a round "back to top" button (bottom-right) that appears after
       scrolling a screen's worth, with a ring showing the same progress
   Both stay hidden on pages too short to scroll.
   ======================================================================== */

const SHOW_AFTER = 0.9; // screens scrolled before the button appears
const RING_R = 20;
const RING_C = 2 * Math.PI * RING_R;

export const ScrollUI: React.FC = () => {
  const [progress, setProgress] = useState(0); // 0..1
  const [showTop, setShowTop] = useState(false);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setScrollable(max > 40);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      setShowTop(y > window.innerHeight * SHOW_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      {/* Progress bar */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-linear-to-r from-accent to-indigo-500 print:hidden",
          !scrollable && "opacity-0"
        )}
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Back to top */}
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop || undefined}
        className={cn(
          "group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface/90 text-primary shadow-lg backdrop-blur print:hidden sm:bottom-8 sm:right-8",
          "transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        {/* Progress ring */}
        <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="24" cy="24" r={RING_R} fill="none" stroke="currentColor" strokeWidth="2" className="text-border" />
          <circle
            cx="24"
            cy="24"
            r={RING_R}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - progress)}
            className="text-accent"
          />
        </svg>
        <ArrowUp className="relative h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    </>
  );
};
