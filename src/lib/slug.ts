/* ========================================================================
   Heading ids — one rule for the whole site
   ========================================================================
   Used by src/mdx-components.tsx (the id on each <h2>/<h3>) and by
   src/lib/projectContent.ts (the "On this page" links), so the two can
   never point at different ids.
   ======================================================================== */

/** "How it's built" → "how-its-built" */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
