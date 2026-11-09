"use client";

import { useState, useEffect } from "react";

/**
 * useActiveSection
 * ================
 * Tracks which section is currently in the viewport using IntersectionObserver.
 * Returns the `id` of the section taking up the most on-screen space so the
 * navbar can highlight the corresponding link.
 *
 * Sections are compared by visible height in pixels, not `intersectionRatio`:
 * the ratio is relative to each section's own height, so a short section that
 * is half visible would otherwise beat a tall one filling the whole screen.
 *
 * @param sectionIds - Array of section element IDs to observe (without "#")
 * @param offset     - Top offset in pixels (to account for sticky navbar height)
 */
const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

export function useActiveSection(
  sectionIds: string[],
  offset: number = 80
): string {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visibleHeights = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRect.height : 0
          );
        }

        let mostVisible = "";
        let maxHeight = 0;
        for (const id of sectionIds) {
          const height = visibleHeights.get(id) ?? 0;
          if (height > maxHeight) {
            maxHeight = height;
            mostVisible = id;
          }
        }

        if (mostVisible) {
          setActiveSection(mostVisible);
        }
      },
      {
        rootMargin: `-${offset}px 0px -40% 0px`,
        threshold: THRESHOLDS,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, offset]);

  return activeSection;
}
