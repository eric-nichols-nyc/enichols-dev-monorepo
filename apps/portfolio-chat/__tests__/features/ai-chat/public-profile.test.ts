import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { resume } from "@/data/resume";

describe("public portfolio data", () => {
  it("keeps personal contact fields out of the browser and the assistant profile", async () => {
    const profile = await readFile("knowledge/candidate/candidate-profile.md", "utf8");
    expect(profile.includes(resume.title)).toBe(true);
    expect("contact" in resume).toBe(false);

    // Assert booleans so a failure never prints contact values to CI logs.
    for (const text of [JSON.stringify(resume), profile]) {
      expect(/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i.test(text)).toBe(false);
      expect(/\b(?:\d[ ().+-]*){9}\d\b/.test(text)).toBe(false);
    }
  });
});
