import { afterEach, describe, expect, it, vi } from "vitest";
import { allProjectsLink, withWorkingLinks } from "@/lib/projectLinks";
import type { ProjectItem } from "@/types";

const base: ProjectItem = { id: "demo", title: "Demo", year: "2026", description: "", tags: [], image: "/x.jpg" };

/** Fake fetch: answers with the status listed for each URL (or throws for "fail") */
function fakeFetch(statuses: Record<string, number | "fail">) {
  vi.stubGlobal("fetch", async (url: string) => {
    const status = statuses[url];
    if (status === "fail") throw new Error("network down");
    return new Response(null, { status: status ?? 200 });
  });
}

afterEach(() => vi.unstubAllGlobals());

describe("withWorkingLinks", () => {
  it("drops links that answer 404 or 410 and keeps the rest", async () => {
    fakeFetch({ "https://github.com/a/private": 404, "https://gone.example": 410, "https://live.example": 200 });
    const p1 = await withWorkingLinks({ ...base, github: "https://github.com/a/private", link: "https://live.example" });
    expect(p1.github).toBeUndefined();
    expect(p1.link).toBe("https://live.example");
    const p2 = await withWorkingLinks({ ...base, link: "https://gone.example" });
    expect(p2.link).toBeUndefined();
  });

  it("keeps a link when the check fails or GitHub is busy (never hides a working link by mistake)", async () => {
    fakeFetch({ "https://down.example": "fail", "https://github.com/a/busy": 429 });
    const p = await withWorkingLinks({ ...base, link: "https://down.example", github: "https://github.com/a/busy" });
    expect(p.link).toBe("https://down.example");
    expect(p.github).toBe("https://github.com/a/busy");
  });

  it("leaves the rest of the project unchanged", async () => {
    fakeFetch({});
    const p = await withWorkingLinks({ ...base, status: "OFFLINE" });
    expect(p).toMatchObject({ id: "demo", status: "OFFLINE" });
  });
});

describe("allProjectsLink", () => {
  const profile = "https://github.com/someone";
  it("hides the link when the profile has no public repos", () => {
    expect(allProjectsLink(profile, 0)).toBeNull();
  });
  it("shows it when there are public repos, or when the count is unknown", () => {
    expect(allProjectsLink(profile, 3)).toBe(profile);
    expect(allProjectsLink(profile, undefined)).toBe(profile);
  });
  it("is null without a profile", () => {
    expect(allProjectsLink(undefined, 5)).toBeNull();
  });
});
