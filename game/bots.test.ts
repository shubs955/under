import { describe, expect, it } from "vitest";
import { botDay, botInitials } from "./bots";
import { questionPoints, scoreGuess } from "./score";
import { seedCrowd, seedValues } from "./seed";

describe("botDay", () => {
  it("scores each bot like a player against the other seeds", () => {
    const values = Float64Array.from([10, 20, 30, 40, 60]); // answer 50: 60 busts
    const d = botDay([{ values, answer: 50 }]);
    // bot 2 (30) beats the bust and 10 and 20: 3 of the 4 others
    expect(d.exact[2]).toBeCloseTo(75);
    expect(d.points[2]).toBe(75);
    expect(d.points[4]).toBe(0);
    expect(d.points[3]).toBe(100);
  });

  it("adds up five questions and matches player scoring", () => {
    const qs = ["GEO-0001", "GEO-0002", "GEO-0003", "GEO-0004", "GEO-0005"].map((id, k) => ({
      q: { id, difficulty: 2, answer: 1000 * (k + 1), scale: "log" as const, spread: null, unit: "m" },
    }));
    const size = 500;
    const day = botDay(qs.map(({ q }) => ({ values: seedValues(q, size), answer: q.answer })));
    expect(day.points.length).toBe(size);
    // Bot 7 scored by hand, the way a player is, against the others.
    let total = 0;
    for (const { q } of qs) {
      const vals = seedValues(q, size);
      const others = Float64Array.from([...vals].filter((_, i) => i !== 7)).sort();
      total += questionPoints(scoreGuess(others, q.answer, vals[7]!)).shown;
    }
    expect(day.points[7]).toBe(total);
    expect(Math.max(...day.points)).toBeLessThanOrEqual(500);
  });

  it("keeps seedCrowd identical to the sorted bot values", () => {
    const q = {
      id: "HIS-0002",
      difficulty: 1,
      answer: 1989,
      scale: "linear" as const,
      spread: 4,
      unit: "year",
    };
    expect(Array.from(seedCrowd(q, 300))).toEqual(Array.from(seedValues(q, 300)).sort((a, b) => a - b));
  });
});

describe("botInitials", () => {
  it("is three capitals, steady, and avoids blocked combinations", () => {
    const a = botInitials(1, 42);
    expect(a).toMatch(/^[A-Z]{3}$/);
    expect(botInitials(1, 42)).toBe(a);
    expect(botInitials(1, 42, new Set([a]))).not.toBe(a);
  });
});
