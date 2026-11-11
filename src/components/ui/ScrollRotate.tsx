"use client";

import React, { useEffect, useRef } from "react";

/* ========================================================================
   ScrollRotate — turns its content as the page scrolls
   ========================================================================
   Sets the CSS variable --orbit-angle on itself: 0deg when the element
   enters the screen from below, `turns` × 360deg when it leaves at the
   top. Scroll down = forward, scroll up = back, stop = still. Children
   use it, e.g. transform: rotate(var(--orbit-angle)).
   Updated once per frame with no React re-renders. Reduced motion: stays
   at 0deg.
   ======================================================================== */

interface ScrollRotateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Full turns while the element crosses the screen */
  turns?: number;
}

export const ScrollRotate: React.FC<ScrollRotateProps> = ({ turns = 1, children, ...props }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top enters at the bottom of the screen, 1 when the bottom leaves at the top
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      el.style.setProperty("--orbit-angle", `${(progress * turns * 360).toFixed(2)}deg`);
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
  }, [turns]);

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
};
