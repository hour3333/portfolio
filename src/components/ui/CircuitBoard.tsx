"use client";

import React, { useEffect, useRef, useState } from "react";
import { CodeXml } from "lucide-react";
import { TECH_ICON_MAP } from "@/components/icons/TechIcons";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/* ========================================================================
   CircuitBoard — the tech stack drawn as a circuit board
   ========================================================================
   - A chip in the middle (the </> screen + your ID number) on a dotted
     board; traces run from its pins to each tool, grouped by side:
     Code (top), Web & Design (right), Tools (bottom), IT (left)
   - When it scrolls into view the chip pops in, the traces draw
     themselves, then the tools pop in; small signals keep running from
     the chip along each trace
   - Hover a tool (mouse): its trace lights up, the others fade back
   - Drawn in a 560 × 560 grid and sized in cqw, so it scales evenly
   - Signals pause while it's off screen; reduced motion → everything
     shown at once, no signals (globals.css "Circuit board")
   - Without JavaScript everything is simply shown
   ======================================================================== */

interface Tool {
  name: string;
  /** Centre of the tool, in the 560 grid */
  x: number;
  y: number;
  /** Trace from a chip pin to the tool (ends under the tool) */
  trace: string;
}

const TOOLS: Tool[] = [
  // Code (top)
  { name: "C++", x: 130, y: 78, trace: "M255 205 V165 L240 150 H145 L130 135 V78" },
  { name: "Python", x: 280, y: 78, trace: "M280 205 V78" },
  { name: "JavaScript", x: 430, y: 78, trace: "M305 205 V165 L320 150 H415 L430 135 V78" },
  // Web & Design (right)
  { name: "React", x: 470, y: 170, trace: "M355 255 H385 L400 240 V185 L415 170 H470" },
  { name: "Next.js", x: 470, y: 280, trace: "M355 280 H470" },
  { name: "Figma", x: 470, y: 390, trace: "M355 305 H385 L400 320 V375 L415 390 H470" },
  // Tools (bottom)
  { name: "Git", x: 200, y: 482, trace: "M255 355 V395 L240 410 H215 L200 425 V482" },
  { name: "Docker", x: 360, y: 482, trace: "M305 355 V395 L320 410 H345 L360 425 V482" },
  // IT (left)
  { name: "Networking", x: 88, y: 230, trace: "M205 255 H175 L150 230 H88" },
  { name: "CCTV", x: 88, y: 330, trace: "M205 305 H175 L150 330 H88" },
];

/** Group names printed on the board, like a circuit board's white labels */
const LABELS = [
  { text: "Code · 3", x: 280, y: 38 },
  { text: "Web & Design · 3", x: 440, y: 432 },
  { text: "Tools · 2", x: 280, y: 528 },
  { text: "IT · 2", x: 88, y: 190 },
  { text: "U1", x: 368, y: 196 },
];

/** Little rings where a trace bends */
const VIAS = [[240, 150], [320, 150], [400, 240], [400, 320], [240, 410], [320, 410], [150, 230], [150, 330]];

/** 5 pins on each side of the chip (each trace starts on one: 255, 280 or 305) */
const PINS = [-50, -25, 0, 25, 50].flatMap((k) => [
  { x: 278 + k, y: 196, w: 4, h: 10 },
  { x: 278 + k, y: 354, w: 4, h: 10 },
  { x: 196, y: 278 + k, w: 10, h: 4 },
  { x: 354, y: 278 + k, w: 10, h: 4 },
]);

const pct = (v: number) => `${(v / 560) * 100}%`;

export const CircuitBoard: React.FC<{ className?: string }> = ({ className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Tell the inline safety-net script (layout.tsx) that JS is running
    document.documentElement.setAttribute("data-hydrated", "");

    // Start once a good part of the board is on screen; pause signals when it leaves
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) setOn(true);
        el.toggleAttribute("data-paused", !entry.isIntersecting);
      },
      { threshold: [0, 0.3] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-on={on ? "" : undefined}
      data-active={active !== null ? "" : undefined}
      onPointerLeave={() => setActive(null)}
      className={cn(
        "circuit @container relative aspect-square overflow-hidden rounded-[5cqw] border border-border bg-surface-muted",
        className
      )}
    >
      {/* Dotted board + soft light behind the chip */}
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-80" />
      <div aria-hidden="true" className="absolute inset-[22%] rounded-full bg-glow opacity-70" />

      {/* Traces, signals, vias and pins (one 560 × 560 drawing) */}
      <svg aria-hidden="true" viewBox="0 0 560 560" className="absolute inset-0 h-full w-full" fill="none">
        <g strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {TOOLS.map((tool, i) => (
            <path
              key={tool.name}
              d={tool.trace}
              pathLength={1}
              style={{ "--i": i } as React.CSSProperties}
              className={cn("circuit-trace stroke-accent", active === i && "is-active")}
            />
          ))}
        </g>
        <g strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {TOOLS.map((tool, i) => (
            <path
              key={tool.name}
              d={tool.trace}
              pathLength={100}
              style={{ "--i": i } as React.CSSProperties}
              className="circuit-signal stroke-accent"
            />
          ))}
        </g>
        {VIAS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" strokeWidth="2" className="fill-surface-muted stroke-accent" />
        ))}
        {PINS.map((p) => (
          <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={p.w} height={p.h} rx="1" className="fill-accent opacity-60" />
        ))}
      </svg>

      {/* Labels printed on the board */}
      {LABELS.map((label) => (
        <span
          key={label.text}
          aria-hidden="true"
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[max(9px,1.8cqw)] uppercase tracking-[0.14em] text-secondary"
          style={{ left: pct(label.x), top: pct(label.y) }}
        >
          {label.text}
        </span>
      ))}

      {/* The chip */}
      <div
        aria-hidden="true"
        className="circuit-chip absolute left-1/2 top-1/2 flex h-[26.8cqw] w-[26.8cqw] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-[1.8cqw] rounded-[3.6cqw] border border-border bg-surface shadow-lg"
      >
        <span className="absolute left-[2.2cqw] top-[2.2cqw] h-[1.3cqw] w-[1.3cqw] rounded-full bg-border" />
        <span className="flex h-[10.4cqw] w-[15.4cqw] items-center justify-center rounded-[2.2cqw] bg-linear-to-br from-accent to-indigo-500 text-on-accent">
          <CodeXml className="h-[5.4cqw] w-[5.4cqw]" strokeWidth={2.5} />
        </span>
        <span className="font-mono text-[max(8px,1.8cqw)] tracking-[0.14em] text-secondary">
          {siteConfig.idCard?.idNumber ?? "U1"}
        </span>
      </div>

      {/* The tools, at the end of their trace */}
      <ul aria-label="Main technologies I use">
        {TOOLS.map((tool, i) => {
          const Icon = TECH_ICON_MAP[tool.name];
          return (
            // The <li> holds the position; the pill inside pops in (transform)
            <li
              key={tool.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: pct(tool.x), top: pct(tool.y) }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            >
              <span
                style={{ "--i": i } as React.CSSProperties}
                className={cn(
                  "circuit-tool inline-flex items-center gap-[1.4cqw] whitespace-nowrap rounded-full border bg-surface px-[2.2cqw] py-[1.4cqw] font-mono text-[max(10px,2.5cqw)] text-primary shadow-md transition-colors duration-200 @max-[380px]:gap-[0.9cqw] @max-[380px]:px-[1.6cqw]",
                  active === i ? "border-accent" : "border-border"
                )}
              >
                {Icon && <Icon className="h-[max(13px,3cqw)] w-[max(13px,3cqw)] shrink-0 text-accent" aria-hidden="true" />}
                {tool.name}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
