import { describe, expect, it } from "vitest";
import { extractResumeText, ResumeParseError } from "../services/resumeParser";

describe("extractResumeText", () => {
  it("extracts text from a plain text buffer", async () => {
    const longEnough = "Jane Doe\nSoftware Engineer\n" + "Built things. ".repeat(10);
    const buffer = Buffer.from(longEnough, "utf-8");
    const text = await extractResumeText(buffer, "text/plain");
    expect(text).toContain("Jane Doe");
  });

  it("rejects text that is too short to be a real resume", async () => {
    const buffer = Buffer.from("hi", "utf-8");
    await expect(extractResumeText(buffer, "text/plain")).rejects.toBeInstanceOf(
      ResumeParseError
    );
  });

  it("rejects unsupported mime types", async () => {
    const buffer = Buffer.from("some data that is definitely long enough to pass the length check", "utf-8");
    await expect(extractResumeText(buffer, "image/png")).rejects.toBeInstanceOf(
      ResumeParseError
    );
  });
});
