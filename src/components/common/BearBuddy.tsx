"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   BearBuddy — "Bao", a little bear peeking up from the bottom corner
   ========================================================================
   - Pops up shortly after the page loads and says hi (on wider screens;
     on phones the bubble would cover the page, so he waits to be tapped)
   - Blinks and bobs; with a mouse, the eyes follow the pointer
   - Click (or Enter/Space): waves and says the next message
   - "Hide Bao" tucks him away for the rest of the visit (sessionStorage)
   - Original SVG drawing; motion is turned off for reduced-motion users
   ======================================================================== */

const MESSAGES = [
  "Hi! I'm Bao 🐻 Yuke's tiny helper.",
  "Psst… click Yuke's photo to see the ID card ✨",
  "Yuke fixes networks AND writes code. Cool, right?",
  "Peek at the Projects page 🚀",
  "Want to say hi? Contact is at the bottom 💌",
  "Have a beary nice day! 🍯",
];

const BUBBLE_MS = 5000;
const HIDDEN_KEY = "bao-hidden";

/* Eye centres in SVG units (viewBox 0 0 120 100) */
const EYES = [
  { cx: 45, cy: 56 },
  { cx: 75, cy: 56 },
];
const LOOK = 2.4; // how far the pupils can move

export const BearBuddy: React.FC = () => {
  const [shown, setShown] = useState(false); // popped up
  const [hidden, setHidden] = useState(false); // tucked away by the visitor
  const [bubble, setBubble] = useState(false);
  const [message, setMessage] = useState(0);
  const [waving, setWaving] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });

  const svgRef = useRef<SVGSVGElement>(null);
  const bubbleTimer = useRef<number | undefined>(undefined);
  const waveTimer = useRef<number | undefined>(undefined);

  const showBubble = useCallback(() => {
    setBubble(true);
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(false), BUBBLE_MS);
  }, []);

  // Pop up a moment after load (unless hidden earlier this visit) and say hi
  useEffect(() => {
    const t = window.setTimeout(() => {
      let wasHidden = false;
      try {
        wasHidden = sessionStorage.getItem(HIDDEN_KEY) === "1";
      } catch {
        /* storage blocked: just show him */
      }
      if (wasHidden) {
        setHidden(true);
        return;
      }
      setShown(true);
      if (window.matchMedia("(min-width: 640px)").matches) showBubble();
    }, 1400);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(bubbleTimer.current);
      window.clearTimeout(waveTimer.current);
    };
  }, [showBubble]);

  // Eyes follow a mouse pointer (not touch), at most once per frame
  useEffect(() => {
    if (!shown || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.56);
        const dist = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, dist / 160); // look further the farther the pointer
        setLook({ x: (dx / dist) * LOOK * k, y: (dy / dist) * LOOK * k });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [shown]);

  const poke = () => {
    // The first poke after the greeting moves on to message 2
    setMessage((m) => (bubble || m > 0 ? (m + 1) % MESSAGES.length : m));
    showBubble();
    setWaving(true);
    window.clearTimeout(waveTimer.current);
    waveTimer.current = window.setTimeout(() => setWaving(false), 1100);
  };

  const hide = () => {
    setBubble(false);
    setShown(false);
    try {
      sessionStorage.setItem(HIDDEN_KEY, "1");
    } catch {
      /* ignore */
    }
    window.setTimeout(() => setHidden(true), 500);
  };

  if (hidden) return null;

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-0 right-3 z-40 print:hidden sm:right-8",
        "transition-transform duration-500 ease-out-expo",
        shown ? "translate-y-0" : "translate-y-[110%]"
      )}
    >
      {/* Speech bubble (always mounted so screen readers hear new messages) */}
      <div aria-live="polite" className="absolute bottom-full right-0 mb-1 flex justify-end">
        <div
          className={cn(
            "relative w-max max-w-[min(15rem,calc(100vw-2rem))] rounded-2xl border border-border bg-surface px-4 py-3 text-sm leading-snug text-primary shadow-lg",
            "origin-bottom-right transition-all duration-300 ease-out-expo",
            bubble ? "pointer-events-auto scale-100 opacity-100" : "scale-90 opacity-0"
          )}
        >
          {bubble && <p>{MESSAGES[message]}</p>}
          {bubble && (
            <button
              type="button"
              onClick={hide}
              className="mt-1.5 inline-flex items-center gap-1 rounded font-mono text-[11px] text-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Hide Bao
            </button>
          )}
          {/* Tail */}
          <span
            aria-hidden="true"
            className="absolute -bottom-[7px] right-10 h-3 w-3 rotate-45 border-b border-r border-border bg-surface"
          />
        </div>
      </div>

      {/* The bear */}
      <button
        type="button"
        onClick={poke}
        aria-label="Bao the bear. Click to say hi"
        tabIndex={shown ? 0 : -1}
        className="group pointer-events-auto block translate-y-[14%] cursor-pointer rounded-t-full transition-transform duration-300 ease-out-expo hover:translate-y-[4%] focus-visible:translate-y-[4%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <svg
          ref={svgRef}
          viewBox="0 0 120 100"
          className="block h-auto w-[78px] animate-bear-bob drop-shadow-md sm:w-[100px]"
          aria-hidden="true"
        >
          <g stroke="#27272A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            {/* Ears */}
            <circle cx="30" cy="26" r="13" fill="#FFFFFF" />
            <circle cx="90" cy="26" r="13" fill="#FFFFFF" />
            <circle cx="30" cy="27" r="6.5" fill="#FBCFE8" stroke="none" />
            <circle cx="90" cy="27" r="6.5" fill="#FBCFE8" stroke="none" />

            {/* Head */}
            <ellipse cx="60" cy="64" rx="46" ry="42" fill="#FFFFFF" />

            {/* Eyes (follow the pointer, blink) */}
            {EYES.map((eye) => (
              <g key={eye.cx} transform={`translate(${look.x} ${look.y})`}>
                <g className="animate-bear-blink">
                  <ellipse cx={eye.cx} cy={eye.cy} rx="4.6" ry="5.4" fill="#18181B" stroke="none" />
                  <circle cx={eye.cx + 1.6} cy={eye.cy - 2} r="1.6" fill="#FFFFFF" stroke="none" />
                </g>
              </g>
            ))}

            {/* Blush */}
            <ellipse cx="33" cy="69" rx="7.5" ry="4.2" fill="#FDA4AF" opacity="0.75" stroke="none" />
            <ellipse cx="87" cy="69" rx="7.5" ry="4.2" fill="#FDA4AF" opacity="0.75" stroke="none" />

            {/* Snout, nose and ω mouth */}
            <ellipse cx="60" cy="70" rx="11" ry="8" fill="#FAFAFA" strokeWidth="1.6" />
            <ellipse cx="60" cy="66.5" rx="3.6" ry="2.6" fill="#27272A" stroke="none" />
            <path d="M54.5 71.5 q2.75 3.6 5.5 0 q2.75 3.6 5.5 0" fill="none" strokeWidth="1.8" />

            {/* Paws resting on the edge; the right one waves */}
            <ellipse cx="34" cy="97" rx="12" ry="8.5" fill="#FFFFFF" />
            <g className={cn(waving && "animate-bear-wave")}>
              <ellipse cx="86" cy="97" rx="12" ry="8.5" fill="#FFFFFF" />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
};
