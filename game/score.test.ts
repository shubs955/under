import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { countAtMost, countBelow, scoreGuess } from "./score";

const sortedArr = fc
  .array(fc.integer({ min: -1000, max: 1000 }), { maxLength: 200 })
  .map((a) => a.sort((x, y) => x - y));

describe("binary search counts", () => {
  it("match a linear scan", () => {
    fc.assert(
      fc.property(sortedArr, fc.integer({ min: -1100, max: 1100 }), (a, v) => {
        expect(countBelow(a, v)).toBe(a.filter((x) => x < v).length);
        expect(countAtMost(a, v)).toBe(a.filter((x) => x <= v).length);
      }),
    );
  });
});

describe("scoreGuess", () => {
  it("scores a small crowd by hand", () => {
    const crowd = [10, 20, 30, 40, 60]; // answer 50: 60 busts
    expect(scoreGuess(crowd, 50, 35)).toEqual({
      busted: false,
      beat: 4,
      crowdSize: 5,
      safeCount: 4,
      rank: 2,
    });
    expect(scoreGuess(crowd, 50, 50)).toEqual({
      busted: false,
      beat: 5,
      crowdSize: 5,
      safeCount: 4,
      rank: 1,
    });
    expect(scoreGuess(crowd, 50, 51).busted).toBe(true);
    expect(scoreGuess(crowd, 50, null)).toMatchObject({ busted: true, beat: 0, rank: null });
  });

  it("ties neither beat nor lose to each other", () => {
    expect(scoreGuess([30, 30, 30], 50, 30)).toMatchObject({ beat: 0, rank: 1 });
  });

  it("a bust never beats anyone, a safe guess always beats every bust", () => {
    fc.assert(
      fc.property(
        sortedArr,
        fc.integer({ min: -1000, max: 1000 }),
        fc.integer({ min: -1100, max: 1100 }),
        (a, ans, g) => {
          const s = scoreGuess(a, ans, g);
          if (g > ans) expect(s.beat).toBe(0);
          else expect(s.beat).toBeGreaterThanOrEqual(a.length - s.safeCount);
        },
      ),
    );
  });

  it("a higher safe guess never scores worse", () => {
    fc.assert(
      fc.property(
        sortedArr,
        fc.integer({ min: -1000, max: 1000 }),
        fc.integer(),
        fc.integer(),
        (a, ans, x, y) => {
          const lo = Math.min(x, y) % 1000,
            hi = Math.max(x, y) % 1000;
          const [g1, g2] = lo <= hi ? [lo, hi] : [hi, lo];
          if (g2 > ans) return;
          const s1 = scoreGuess(a, ans, g1),
            s2 = scoreGuess(a, ans, g2);
          expect(s2.beat).toBeGreaterThanOrEqual(s1.beat);
          expect(s2.rank!).toBeLessThanOrEqual(s1.rank!);
        },
      ),
    );
  });
});
