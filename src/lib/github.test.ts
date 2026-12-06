import { describe, expect, it } from "vitest";
import { githubUsername } from "@/lib/github";

describe("githubUsername", () => {
  it("reads the username from a profile link", () => {
    expect(githubUsername("https://github.com/hour3333")).toBe("hour3333");
    expect(githubUsername("https://www.github.com/hour3333/")).toBe("hour3333");
    expect(githubUsername("https://github.com/hour3333?tab=repositories")).toBe("hour3333");
  });

  it("is null for other links", () => {
    expect(githubUsername("https://t.me/someone")).toBeNull();
    expect(githubUsername("")).toBeNull();
  });
});
