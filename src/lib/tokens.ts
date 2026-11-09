/**
 * Design Tokens
 * =============
 * Centralized design token definitions for use in TypeScript.
 * These mirror the CSS custom properties in globals.css and can be
 * imported by any component that needs programmatic access to tokens.
 */

export const colors = {
  background: "#FAFAFA",
  white: "#FFFFFF",
  primary: "#202020",
  secondary: "#6B6B6B",
  accent: "#3478C8",
  accentHover: "#2A60A8",
  accentLight: "#EBF2FC",
  border: "#E5E5E5",
  surface: "#FFFFFF",
  surfaceMuted: "#F5F5F5",
  success: "#23724A",
  successLight: "#E8F5EE",
  error: "#D14343",
  errorLight: "#FCECEC",
  warning: "#8A5A00",
  warningLight: "#FDF4E3",
} as const;

export const fonts = {
  /** Headings — Inter, Bold 700 */
  heading: "var(--font-sans)",
  /** Body / Nav — Roboto Mono, Regular 400 */
  body: "var(--font-mono)",
  /** Buttons — Roboto Mono, Medium 500 */
  button: "var(--font-mono)",
  /** Project titles — Roboto Mono, Bold 700 */
  project: "var(--font-mono)",
} as const;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const radii = {
  sm: "0.25rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
  "2xl": "1rem",
  full: "9999px",
} as const;

export const shadows = {
  xs: "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
  sm: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -2px rgba(0, 0, 0, 0.03)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.04), 0 4px 6px -4px rgba(0, 0, 0, 0.02)",
} as const;

/**
 * Spacing follows a 4px grid.
 * Use Tailwind utilities (p-4, m-8, gap-6, etc.) in markup.
 * These values are for programmatic use only.
 */
export const spacing = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
} as const;

/** Section padding presets for consistent vertical rhythm */
export const sectionSpacing = {
  /** Small sections: py-12 */
  sm: "py-12",
  /** Default sections: py-16 md:py-20 */
  default: "py-16 md:py-20",
  /** Hero / large sections: py-20 md:py-28 */
  lg: "py-20 md:py-28",
} as const;

export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
