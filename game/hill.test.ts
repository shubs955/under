import { describe, expect, it } from "vitest";
import { crowdHill, HILL_COLUMNS } from "./hill";
import { seedCrowd } from "./seed";

const everest = {
  id: "GEO-0001",
  difficulty: 1,
  answer: 8849,
  scale: "log" as const,
  spread: null,
  unit: "meters",
};

describe("crowdHill", () => {
  it("summarises the crowd as a normalised curve with the answer and guess placed", () => {
    const h = crowdHill(seedCrowd(everest), 8849, 7000, "log", 8849 * 0.25);
    expect(h.density).toHaveLength(HILL_COLUMNS);
    expect(Math.max(...h.density)).toBe(1);
    expect(h.density.every((v) => v >= 0 && v <= 1)).toBe(true);
    expect(h.youAt!).toBeLessThan(h.answerAt);
    expect(h.wentOver).toBeGreaterThan(0);
    expect(h.wentOver).toBeLessThan(100);
  });
  it("handles a timeout and linear questions", () => {
    const years = Float64Array.from([1960, 1965, 1968, 1969, 1969, 1970, 1975]);
    const h = crowdHill(years, 1969, null, "linear", 6);
    expect(h.youAt).toBeNull();
    expect(h.wentOver).toBe(29);
  });
});
