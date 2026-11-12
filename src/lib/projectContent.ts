import fs from "node:fs";
import path from "node:path";

/* ========================================================================
   Project MDX helpers — reading time + "On this page" headings
   ========================================================================
   Server only (uses node:fs). Reads src/content/projects/<id>.mdx as
   plain text and works out:
     · how long it takes to read (~200 words a minute, at least 1)
     · the list of `## ` headings, with the same ids the MDX page gives them
   fs.readFileSync is a "predictable value" under cacheComponents, so the
   result is baked into the static page at build time (no "use cache"
   needed). If the file can't be read, the page just shows less.
   ======================================================================== */

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "projects");
const WORDS_PER_MINUTE = 200;

export interface TocHeading {
  /** Matches the id src/mdx-components.tsx puts on the <h2> */
  id: string;
  /** Plain text label */
  text: string;
}

export interface ProjectContentInfo {
  words: number;
  minutes: number;
  headings: TocHeading[];
}

/**
 * Same steps as slugify() in src/mdx-components.tsx — keep the two in sync,
 * or the table of contents links will point at the wrong ids.
 * "How it's built" → "how-its-built"
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Drops MDX comments and import/export lines — not part of the reading text */
function stripNonProse(source: string): string {
  return source
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ") // {/* MDX comments */}
    .replace(/^\s*(import|export)\s.*$/gm, " "); // import / export lines
}

/** Removes JSX tags like <StatGrid items={[...]} />, even across lines */
function stripJsx(source: string): string {
  let out = "";
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1] ?? "";
    if (ch === "<" && /[A-Za-z/>]/.test(next)) {
      // Skip to the closing ">", ignoring any ">" inside {braces} or "quotes"
      let depth = 0;
      let quote: string | null = null;
      i++;
      while (i < source.length) {
        const c = source[i];
        if (quote) {
          if (c === quote) quote = null;
        } else if (c === '"' || c === "'" || c === "`") quote = c;
        else if (c === "{") depth++;
        else if (c === "}") depth--;
        else if (c === ">" && depth <= 0) break;
        i++;
      }
      i++;
      out += " ";
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

/** Turns markdown into plain words: [text](url) → text, no #, *, `, > etc. */
function stripMarkdown(source: string): string {
  return source
    .replace(/```[^\n]*/g, " ") // code fence markers (the code itself stays)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images → alt text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links → link text
    .replace(/^\s{0,3}#{1,6}\s+/gm, "") // heading marks
    .replace(/^\s*>\s?/gm, "") // quotes
    .replace(/^\s*([-*+]|\d+\.)\s+/gm, "") // list markers
    .replace(/[*_`~|]/g, " ") // emphasis, code, tables
    .replace(/&[a-z]+;/gi, " "); // HTML entities
}

/** Number of real words (tokens with at least one letter or digit) */
export function countWords(mdxSource: string): number {
  const text = stripMarkdown(stripJsx(stripNonProse(mdxSource)));
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * `## ` headings, in order. Skips headings inside ``` code blocks.
 * The id only uses plain text, like slugify() in mdx-components.tsx
 * (which ignores **bold**, `code` and links inside a heading).
 */
export function extractHeadings(mdxSource: string): TocHeading[] {
  const headings: TocHeading[] = [];
  let inCode = false;

  for (const line of stripNonProse(mdxSource).split("\n")) {
    if (/^\s*```/.test(line)) {
      inCode = !inCode;
      continue;
    }
    const match = !inCode && /^ {0,3}##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const raw = match[1];
    // What the reader sees: markup removed, words kept
    const text = raw
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    // What slugify() sees: only the plain string parts of the heading
    const plain = raw
      .replace(/\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/(\*\*|__)[^*_]+\1/g, "")
      .replace(/([*_])[^*_]+\1/g, "")
      .replace(/`[^`]*`/g, "");
    const id = slugifyHeading(plain);

    if (id && text) headings.push({ id, text });
  }
  return headings;
}

/** Reading time + headings for one project, or null if its MDX file can't be read */
export function getProjectContentInfo(id: string): ProjectContentInfo | null {
  // Only simple ids, so the path can never leave the content folder
  if (!/^[a-z0-9-]+$/.test(id)) return null;

  let source: string;
  try {
    source = fs.readFileSync(path.join(CONTENT_DIR, `${id}.mdx`), "utf8");
  } catch {
    return null;
  }

  const words = countWords(source);
  return { words, minutes: readingMinutes(words), headings: extractHeadings(source) };
}
