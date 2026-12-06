import { describe, expect, it } from "vitest";
import { countWords, extractHeadings, getProjectContentInfo, readingMinutes } from "@/lib/projectContent";

const SAMPLE = `import { StatGrid } from "@/components/projects/StatGrid";

## What it does

A **trip planner** for [Cambodia](https://example.com).

{/* A comment that isn't part of the text */}
<StatGrid
  items={[
    { value: "60", label: "Universities > 50" },
  ]}
/>

## How it's built

\`\`\`bash
## not a heading inside code
npm run build
\`\`\`
`;

describe("countWords", () => {
  it("counts the reading text: no imports, comments, JSX props or ``` markers", () => {
    // What it does (3) + A trip planner for Cambodia (5) + How it's built (3)
    // + the code itself, which is still read: "not a heading inside code" (5) + "npm run build" (3)
    expect(countWords(SAMPLE)).toBe(19);
  });
});

describe("readingMinutes", () => {
  it("is at least 1 minute and rounds at 200 words a minute", () => {
    expect(readingMinutes(0)).toBe(1);
    expect(readingMinutes(150)).toBe(1);
    expect(readingMinutes(500)).toBe(3);
  });
});

describe("extractHeadings", () => {
  it("finds ## headings with the same ids the page gives them, skipping code blocks", () => {
    expect(extractHeadings(SAMPLE)).toEqual([
      { id: "what-it-does", text: "What it does" },
      { id: "how-its-built", text: "How it's built" },
    ]);
  });

  it("shows bold and link text, but leaves them out of the id (like the page does)", () => {
    expect(extractHeadings("## Built with **Next.js** and [Vite](https://vitejs.dev)")).toEqual([
      { id: "built-with-and", text: "Built with Next.js and Vite" },
    ]);
  });
});

describe("getProjectContentInfo", () => {
  it("refuses ids that could leave the content folder", () => {
    expect(getProjectContentInfo("../../package")).toBeNull();
  });

  it("returns null for a project without an MDX file", () => {
    expect(getProjectContentInfo("does-not-exist")).toBeNull();
  });
});
