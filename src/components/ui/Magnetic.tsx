"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   Magnetic — a button that leans toward the mouse
   ========================================================================
   - Wrap a button or link: while the mouse is over it, it moves a few
     pixels toward the pointer, and springs back when the mouse leaves
   - Computers with a mouse only (hover + fine pointer); off on touch
     screens and with reduced motion, where it simply stays put
   - Moves this wrapper with transform, so the button's own hover styles
     keep working; one update per frame
   ======================================================================== */

export const Magnetic: React.FC<{ strength?: number; className?: string; children: React.ReactNode }> = ({
  strength = 0.22,
  className,
  children,
}) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let dx = 0;
    let dy = 0;

    const apply = () => {
      frame = 0;
      el.style.transform = dx || dy ? `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)` : "";
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches || reduced.matches) return;
      const r = el.getBoundingClientRect();
      // At most ~8px, whatever the button size
      dx = Math.max(-8, Math.min(8, (e.clientX - (r.left + r.width / 2)) * strength));
      dy = Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * strength));
      el.setAttribute("data-pulled", "");
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      dx = 0;
      dy = 0;
      el.removeAttribute("data-pulled");
      if (!frame) frame = requestAnimationFrame(apply);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <span ref={ref} className={cn("magnetic inline-flex", className)}>
      {children}
    </span>
  );
};
