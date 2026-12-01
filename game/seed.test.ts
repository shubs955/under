import { describe, expect, it } from "vitest";
import { scoreGuess } from "./score";
import { crowdSample, SEED_CROWD_SIZE, SEED_MODEL_VERSION, seedCrowd } from "./seed";

const everest = {
  id: "GEO-0001",
  difficulty: 1,
  answer: 8849,
  scale: "log" as const,
  spread: null,
  unit: "meters",
};
const wall = {
  id: "HIS-0002",
  difficulty: 1,
  answer: 1989,
  scale: "linear" as const,
  spread: 4,
  unit: "year",
};

describe("seed crowd", () => {
  it("is the configured size, sorted, and finite", () => {
    const c = seedCrowd(everest);
    expect(c.length).toBe(SEED_CROWD_SIZE);
    for (let i = 1; i < c.length; i++) expect(c[i]! >= c[i - 1]!).toBe(true);
    expect(c.every((v) => Number.isFinite(v) && v > 0)).toBe(true);
  });

  it("is identical on every call", () => {
    expect(Array.from(seedCrowd(wall))).toEqual(Array.from(seedCrowd(wall)));
  });

  // Golden values. If these move, every rank moves: bump SEED_MODEL_VERSION.
  it("matches golden values for seed-v1", () => {
    expect(SEED_MODEL_VERSION).toBe("seed-v1");
    const pick = (c: Float64Array) =>
      [0, 0.1, 0.25, 0.5, 0.75, 0.9, 0.999].map((f) => c[Math.floor(f * (c.length - 1))]);
    expect(pick(seedCrowd(everest))).toMatchInlineSnapshot(`
      [
        2100,
        5600,
        7100,
        8700,
        10000,
        11600,
        19000,
      ]
    `);
    expect(pick(seedCrowd(wall))).toMatchInlineSnapshot(`
      [
        1977,
        1984,
        1986,
        1988,
        1989,
        1990,
        1994,
      ]
    `);
  });

  it("behaves like a crowd: a real share busts but not most, years are whole", () => {
    for (const q of [everest, wall]) {
      const c = seedCrowd(q);
      const bust = 1 - scoreGuess(c, q.answer, q.answer).safeCount / c.length;
      expect(bust).toBeGreaterThan(0.03);
      expect(bust).toBeLessThan(0.6); // the bias per question can push a crowd over
    }
    expect(seedCrowd(wall).every(Number.isInteger)).toBe(true);
  });

  it("samples quantiles in order", () => {
    const s = crowdSample(seedCrowd(everest), 140);
    expect(s).toHaveLength(140);
    expect([...s].sort((a, b) => a - b)).toEqual(s);
  });
});
