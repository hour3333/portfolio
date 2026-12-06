/* ========================================================================
   Experience helpers (used by sections/Experience.tsx)
   ======================================================================== */

export interface Duty {
  /** "Networking" in "Networking: help set up …"; missing when there's no "Title:" */
  title?: string;
  /** The sentence, starting with a capital letter */
  text: string;
}

/** "Networking: help set up …" → { title: "Networking", text: "Help set up …" } */
export function splitDuty(point: string): Duty {
  const match = point.match(/^([^:]{1,30}):\s+(.+)$/);
  if (!match) return { text: point };
  const text = match[2];
  return { title: match[1].trim(), text: text.charAt(0).toUpperCase() + text.slice(1) };
}
