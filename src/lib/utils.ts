import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CSSProperties } from "react";

/**
 * Merges Tailwind classes cleanly with clsx and twMerge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Position of a `.reveal-item` in its pop-in sequence (0 = first).
 * Each step adds ~55ms of delay — see globals.css.
 */
export function staggerStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}
