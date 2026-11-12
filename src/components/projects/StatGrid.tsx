import React from "react";
import { CountUp } from "@/components/ui/CountUp";

/* ========================================================================
   StatGrid — "By the numbers" tiles for a project page
   ========================================================================
   Use from MDX:  <StatGrid items={[{ value: "95", label: "Automated tests" }]} />
   2 columns on phones, 4 from sm up. Server component; only the numbers
   are client (<CountUp> counts them up once they scroll into view).
   ======================================================================== */

export interface StatGridItem {
  value: string;
  label: string;
}

export const StatGrid: React.FC<{ items: StatGridItem[] }> = ({ items }) => (
  <dl className="my-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {items.map((item) => (
      <div key={item.label} className="spotlight relative flex flex-col rounded-xl border border-border bg-surface p-4">
        <dt className="order-2 mt-1 text-sm leading-snug text-secondary">{item.label}</dt>
        <dd className="order-1 text-2xl font-semibold tracking-tight text-accent tabular-nums">
          <CountUp value={item.value} />
        </dd>
      </div>
    ))}
  </dl>
);
