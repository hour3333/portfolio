"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { TocHeading } from "@/lib/projectContent";

/* ========================================================================
   TableOfContents — "On this page" sidebar for project pages (lg+)
   ========================================================================
   - Sticky list of the page's h2 headings (worked out on the server)
   - The section you are reading is highlighted: accent text + accent bar,
     aria-current="location" for screen readers
   - One IntersectionObserver watches the headings (plus a "scrollend"
     catch-up), so nothing runs on every scroll frame
   - Clicking scrolls smoothly (CSS scroll-behavior on <html>, which
     turns itself off under reduced motion)
   Phones/tablets get a plain <details> list instead (in the page itself).
   ======================================================================== */

/** A heading counts as "reached" once its top passes this line (px from the top).
 *  A clicked heading lands ~96–160px down (html scroll-padding + the h2's
 *  scroll-mt-24), so the line sits just below that. */
const ACTIVE_LINE = 200;

export const TableOfContents: React.FC<{ headings: TocHeading[]; className?: string }> = ({
  headings,
  className,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    // Active = the last heading above the line (none before the first one)
    const update = () => {
      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= ACTIVE_LINE) current = el.id;
        else break;
      }
      // At the very bottom, the last short section can't reach the line
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && elements[elements.length - 1].getBoundingClientRect().top < window.innerHeight) {
        current = elements[elements.length - 1].id;
      }
      setActiveId(current);
    };

    // Fires whenever a heading crosses the line (or enters/leaves the screen)
    const observer = new IntersectionObserver(update, {
      rootMargin: `-${ACTIVE_LINE}px 0px 0px 0px`,
      threshold: [0, 1],
    });
    elements.forEach((el) => observer.observe(el));
    // Catch-up once scrolling stops (big jumps like the End key, or reaching
    // the bottom). Browsers without "scrollend" just skip this.
    window.addEventListener("scrollend", update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", update);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-labelledby="toc-title" className={cn("sticky top-24", className)}>
      <p id="toc-title" className="font-mono text-xs uppercase tracking-wider text-secondary">
        On this page
      </p>
      <ul className="mt-4 max-h-[calc(100vh-10rem)] space-y-0.5 overflow-y-auto border-l border-border">
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={() => setActiveId(heading.id)}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l-2 py-1.5 pl-4 pr-2 text-sm leading-snug transition-colors duration-200",
                  "focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "border-accent font-medium text-accent"
                    : "border-transparent text-secondary hover:border-border hover:text-primary"
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
