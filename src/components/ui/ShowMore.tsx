"use client";

import React, { useId, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/* ========================================================================
   ShowMore — shortens a long block on phones, with a "Show all" button
   ========================================================================
   - Children marked with the class `show-more-extra` are hidden on phones
     (under 640px) until the button is pressed; computers always see
     everything and never get a button
   - Before JavaScript runs (or without it) nothing is hidden and there is
     no button, so content can never get stuck out of sight
   - The button says what it does ("Show all 7 groups") and reports
     open / closed to screen readers (aria-expanded)
   ======================================================================== */

const noSubscribe = () => () => {};
const isClient = () => true;
const isServer = () => false;

export const ShowMore: React.FC<{
  /** e.g. "Show all 7 groups" */
  moreLabel: string;
  lessLabel?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ moreLabel, lessLabel = "Show less", className, children }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  // false in the HTML and before hydration, true once React runs: only
  // shorten once the button can work
  const ready = useSyncExternalStore(noSubscribe, isClient, isServer);

  return (
    <div className={className}>
      <div
        id={id}
        data-show-more={ready ? "" : undefined}
        data-open={open ? "" : undefined}
        className="show-more relative"
      >
        {children}
      </div>
      {ready && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted px-4 text-sm font-medium text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:hidden"
        >
          {open ? lessLabel : moreLabel}
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
