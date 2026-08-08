import { describe, expect, it } from "vitest";
import { resumeAnalysisSchema } from "../utils/analysisSchema";

describe("resumeAnalysisSchema", () => {
  it("fills in safe defaults for a minimal/partial AI response", () => {
    const minimal = { candidate: { name: "Jane Doe" } };
    const result = resumeAnalysisSchema.safeParse(minimal);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.candidate.name).toBe("Jane Doe");
      expect(result.data.candidate.email).toBe("");
      expect(result.data.skills.technical).toEqual([]);
      expect(result.data.atsScore).toBe(0);
      expect(result.data.jobMatch).toBeNull();
    }
  });

  it("clamps out-of-range scores instead of throwing", () => {
    const bad = { atsScore: 500 };
    const result = resumeAnalysisSchema.safeParse(bad);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.atsScore).toBe(0); // .catch(0) fallback since 500 fails min/max
    }
  });
});
