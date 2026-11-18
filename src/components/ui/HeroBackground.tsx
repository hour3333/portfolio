"use client";

import React, { useEffect, useRef } from "react";

/* ========================================================================
   HeroBackground — dot grid with a moving light, plus a drifting glow
   ========================================================================
   - Grey dot grid fading out from the top (same as before)
   - A soft circle of light slowly wanders over the grid and turns the dots
     it passes blue (CSS only, so it also runs without JavaScript)
   - Computers with a mouse: while the mouse is over the hero, the light
     follows it instead (the wandering one fades out)
   - The accent glow behind the name slowly drifts and grows
   - Cheap to draw: the light is a small box moved with transform; its
     dots shift back by the same amount so they line up with the grid
   - Paused while the hero is off screen; reduced motion → still grid +
     glow, no light (globals.css "Hero background")
   - Put it as the first child of a `relative isolate` section; it listens
     to that section for the mouse
   ======================================================================== */

export const HeroBackground: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const mouseLightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const light = mouseLightRef.current;
    const section = root?.parentElement;
    if (!root || !light || !section) return;

    // Nothing moves while the hero is scrolled away
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) root.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(root);

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let x = 0;
    let y = 0;

    const draw = () => {
      frame = 0;
      const radius = light.offsetWidth / 2;
      const left = x - radius;
      const top = y - radius;
      light.style.transform = `translate(${left}px, ${top}px)`;
      // Shift the dots back so they sit exactly on the grey grid
      light.style.backgroundPosition = `${-left}px ${-top}px, 0 0`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
      const rect = root.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      root.setAttribute("data-pointer", "");
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onLeave = () => root.removeAttribute("data-pointer");

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0 -z-10">
      <div className="hero-fade absolute inset-0 bg-dots" />
      <div className="hero-fade-soft absolute inset-0 overflow-hidden">
        <div className="hero-light hero-light-wander" />
        <div ref={mouseLightRef} className="hero-light hero-light-mouse" />
      </div>
      <div className="animate-hero-glow absolute left-1/2 top-0 h-[560px] w-[min(1100px,150vw)] -translate-x-1/2 -translate-y-1/3 bg-glow opacity-60 dark:opacity-80" />
    </div>
  );
};
