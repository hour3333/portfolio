"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   TimelineProgress — fills a timeline line as you scroll
   ========================================================================
   - Sets --progress (0 → 1) on itself: how much of the timeline has
     passed the line 60% down the screen. Use it on the coloured line,
     e.g. transform: scaleY(var(--progress, 1)).
   - Each `.timeline-dot` inside gets data-lit once it passes that line
     (it stays lit), so it can light up.
   - Only listens while the timeline is near the screen; one update per
     frame. Reduced motion: full line and all dots lit straight away.
   - Without JavaScript the line is simply full (the CSS fallback is 1).
   ======================================================================== */

export const TimelineProgress: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const dots = [...el.querySelectorAll<HTMLElement>(".timeline-dot")];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--progress", "1");
      for (const dot of dots) dot.setAttribute("data-lit", "");
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const mark = window.innerHeight * 0.6;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (mark - rect.top) / Math.max(1, rect.height)));
      el.style.setProperty("--progress", progress.toFixed(3));
      for (const dot of dots) {
        if (!dot.hasAttribute("data-lit") && dot.getBoundingClientRect().top < mark) dot.setAttribute("data-lit", "");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Listen only while the timeline is on (or near) the screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll);
          onScroll();
        } else {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          update(); // settle at 0 or 1 when it leaves
        }
      },
      { rootMargin: "20% 0px 20% 0px" }
    );
    el.style.setProperty("--progress", "0");
    observer.observe(el);
    update();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
};
