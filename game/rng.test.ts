import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { hash32, mulberry32, normal, rngFor } from "./rng";

describe("deterministic rng", () => {
  // Golden values. If these change, every seed crowd changes and every rank
  // moves. Only update them together with a new seed model version.
  it("matches golden values", () => {
    expect(hash32("GEO-0001|v1")).toBe(3665899239);
    const r = rngFor("GEO-0001", "v1");
    const first = [r(), r(), r()].map((x) => Number(x.toFixed(12)));
    expect(first).toMatchInlineSnapshot(`
      [
        0.167943159351,
        0.186789914966,
        0.668924831552,
      ]
    `);
  });

  it("is repeatable for the same key", () => {
    fc.assert(
      fc.property(fc.string(), fc.integer(), (id, version) => {
        const a = rngFor(id, version);
        const b = rngFor(id, version);
        for (let i = 0; i < 5; i++) expect(a()).toBe(b());
      }),
    );
  });

  it("gives different streams for different questions", () => {
    expect(rngFor("GEO-0001", "v1")()).not.toBe(rngFor("GEO-0002", "v1")());
    expect(rngFor("GEO-0001", "v1")()).not.toBe(rngFor("GEO-0001", "v2")());
  });

  it("stays in [0, 1)", () => {
    const r = mulberry32(42);
    for (let i = 0; i < 100_000; i++) {
      const x = r();
      expect(x >= 0 && x < 1).toBe(true);
    }
  });

  it("produces roughly standard normals", () => {
    const r = mulberry32(7);
    const n = 50_000;
    let sum = 0;
    let sq = 0;
    for (let i = 0; i < n; i++) {
      const z = normal(r);
      sum += z;
      sq += z * z;
    }
    const mean = sum / n;
    expect(Math.abs(mean)).toBeLessThan(0.02);
    expect(Math.abs(sq / n - mean * mean - 1)).toBeLessThan(0.03);
  });
});
