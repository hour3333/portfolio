import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { detailProjects, projectsData } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";
import { extractHeadings } from "@/lib/projectContent";

/* Checks on the site's own content, so a typo can't ship a broken page */

const root = process.cwd();
const publicFile = (src: string) => path.join(root, "public", src);

describe("projects", () => {
  it("have unique ids that are safe in a URL", () => {
    const ids = projectsData.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it("each have their picture in public/", () => {
    for (const p of projectsData) {
      if (p.image.startsWith("/")) expect(fs.existsSync(publicFile(p.image)), p.image).toBe(true);
    }
  });

  it("with a detail page have an MDX file with unique, non-empty headings", () => {
    for (const p of detailProjects) {
      const file = path.join(root, "src/content/projects", `${p.id}.mdx`);
      expect(fs.existsSync(file), file).toBe(true);
      const ids = extractHeadings(fs.readFileSync(file, "utf8")).map((h) => h.id);
      expect(ids.length, p.id).toBeGreaterThan(0);
      expect(new Set(ids).size, `duplicate heading in ${p.id}`).toBe(ids.length);
    }
  });
});

describe("site config", () => {
  it("points the profile photo at a file that exists", () => {
    const src = siteConfig.photo.src;
    if (src.startsWith("/")) expect(fs.existsSync(publicFile(src)), src).toBe(true);
  });

  it("has a site URL without a trailing slash", () => {
    expect(siteConfig.url).not.toMatch(/\/$/);
  });
});
