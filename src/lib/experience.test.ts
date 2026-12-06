import { describe, expect, it } from "vitest";
import { splitDuty } from "@/lib/experience";

describe("splitDuty", () => {
  it('splits "Title: text" and capitalises the text', () => {
    expect(splitDuty("Networking: help set up and maintain the office network.")).toEqual({
      title: "Networking",
      text: "Help set up and maintain the office network.",
    });
  });

  it("keeps a sentence without a title as it is", () => {
    expect(splitDuty("Fixed printers and laptops.")).toEqual({ text: "Fixed printers and laptops." });
  });

  it("doesn't treat a long first clause or a time like 9:30 as a title", () => {
    const long = "This is a very long sentence before any colon appears: and then more";
    expect(splitDuty(long)).toEqual({ text: long });
    expect(splitDuty("Open at 9:30 every day")).toEqual({ text: "Open at 9:30 every day" });
  });
});
