"use client";

import { useState, useEffect } from "react";

/**
 * useActiveSection
 * ================
 * Tracks which section is currently in the viewport using IntersectionObserver.
 * Returns the `id` of the most visible section so the navbar can highlight
 * the corresponding link.
 *
 * @param sectionIds - Array of section element IDs to observe (without "#")
 * @param offset     - Top offset in pixels (to account for sticky navbar height)
 */
export function useActiveSection(
  sectionIds: string[],
  offset: number = 80
): string {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibilityMap = new Map<string, number>();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibilityMap.set(id, entry.intersectionRatio);
          });

          // Find the section with the highest visibility ratio
          let maxRatio = 0;
          let mostVisible = "";
          visibilityMap.forEach((ratio, sectionId) => {
            if (ratio > maxRatio) {
              maxRatio = ratio;
              mostVisible = sectionId;
            }
          });

          if (mostVisible) {
            setActiveSection(mostVisible);
          }
        },
        {
          rootMargin: `-${offset}px 0px -40% 0px`,
          threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sectionIds, offset]);

  return activeSection;
}
