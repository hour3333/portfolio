import { describe, expect, it } from "vitest";
import { slugifyHeading } from "@/lib/slug";

describe("slugifyHeading", () => {
  it("makes a lowercase, dash-separated id", () => {
    expect(slugifyHeading("What it does")).toBe("what-it-does");
  });

  it("drops apostrophes instead of turning them into dashes", () => {
    expect(slugifyHeading("How it's built")).toBe("how-its-built");
    expect(slugifyHeading("What’s next")).toBe("whats-next");
  });

  it("collapses symbols and trims dashes at the ends", () => {
    expect(slugifyHeading("  Real data, not made up!  ")).toBe("real-data-not-made-up");
    expect(slugifyHeading("C++ & Python")).toBe("c-python");
  });

  it("returns an empty string when nothing is left", () => {
    expect(slugifyHeading("—")).toBe("");
  });
});
