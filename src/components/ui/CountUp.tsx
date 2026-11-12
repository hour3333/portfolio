"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* ========================================================================
   CountUp — a stat number that counts up when it scrolls into view
   ========================================================================
   Give it the final value as a string: "19", "12.9k", "$1,200", "2026".
     · Only the number part moves; the prefix/suffix ("k", "$") and the
       number of decimals stay the same ("12.9k" goes 0.0 → 12.9, then "k")
     · Years (1900–2100) don't start at 0: they count up the last 12 years
     · Values with no number ("N/A") are shown as they are
   Server render, no-JS and the first client render all show the FINAL
   value, so SEO, link previews and screenshots get the real number and
   there is no hydration mismatch. Only after hydration, and only while the
   number is still waiting or moving, do we swap in the start value.
   Starts once, when at least half the number is visible (~1.1s, ease-out,
   requestAnimationFrame). Reduced motion → no animation, final value only.
   Screen readers: while it moves, the ticking text is aria-hidden and an
   sr-only copy holds the final value, so they never hear the count.
   ======================================================================== */

const DURATION = 1100; // ms
const YEAR_LEAD = 12; // years count up from (year - 12)

interface Parsed {
  prefix: string;
  suffix: string;
  start: number;
  end: number;
  decimals: number;
  grouped: boolean; // had thousands commas ("1,200")
}

/** Split "12.9k" into prefix "", number 12.9 (1 decimal), suffix "k". */
function parse(value: string): Parsed | null {
  const match = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/);
  if (!match) return null;
  const [, prefix, numText, suffix] = match;
  const end = Number(numText.replace(/,/g, ""));
  if (!Number.isFinite(end)) return null;

  const decimals = numText.split(".")[1]?.length ?? 0;
  const grouped = numText.includes(",");
  const isYear = !prefix && !suffix && /^\d{4}$/.test(numText) && end >= 1900 && end <= 2100;

  return { prefix, suffix, start: isYear ? end - YEAR_LEAD : 0, end, decimals, grouped };
}

function format(n: number, p: Parsed): string {
  const num = p.grouped
    ? n.toLocaleString("en-US", { minimumFractionDigits: p.decimals, maximumFractionDigits: p.decimals })
    : n.toFixed(p.decimals);
  return `${p.prefix}${num}${p.suffix}`;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const CountUp: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  // null = show the plain final value (server, no-JS, reduced motion, done)
  const [display, setDisplay] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    const parsed = parse(value);
    if (!el || !parsed || parsed.start === parsed.end) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    const run = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / DURATION);
        const n = parsed.start + (parsed.end - parsed.start) * easeOutCubic(t);
        if (t < 1) {
          setDisplay(format(n, parsed));
          frame = requestAnimationFrame(tick);
        } else {
          setDisplay(null); // back to the plain final value
        }
      };
      setDisplay(format(parsed.start, parsed));
      frame = requestAnimationFrame(tick);
    };

    // The first callback fires right away: park on the start value until
    // half of the number is on screen, then count up once.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        } else {
          setDisplay(format(parsed.start, parsed));
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  // Same outer box in both states (inline-grid), so the swap causes no layout shift
  return (
    <span ref={ref} className={cn("inline-grid tabular-nums", className)}>
      {display === null ? (
        <span className="col-start-1 row-start-1">{value}</span>
      ) : (
        <>
          {/* Invisible final value reserves the full width, so nothing jumps */}
          <span aria-hidden="true" className="invisible col-start-1 row-start-1">
            {value}
          </span>
          <span aria-hidden="true" className="col-start-1 row-start-1">
            {display}
          </span>
          <span className="sr-only">{value}</span>
        </>
      )}
    </span>
  );
};
