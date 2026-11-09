"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Reveal — fade/slide children in when they scroll into view
   ========================================================================
   - One-shot: stops observing once visible
   - `delay` (ms) staggers items in a list or grid
   - `group` only triggers the children's `.reveal-item` pop-ins; the
     block itself doesn't move (used for headings)
   - Styles live in globals.css (.reveal / .is-visible); they only hide
     content when JS is running and are disabled for reduced motion
   - Use for content below the fold; above-the-fold content would stay
     hidden until hydration
   ======================================================================== */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  group?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({ children, className, delay = 0, group = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Tell the inline safety-net script (layout.tsx) that reveals are working
    document.documentElement.setAttribute("data-hydrated", "");

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal-root", !group && "reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};
