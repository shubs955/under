import { describe, expect, it } from "vitest";
import { dateForDay, dayNumber, daysBetween, nextRollover, nyDate } from "./day";

describe("day math", () => {
  it("day 1 is launch day in New York", () => {
    // 2026-12-01 00:00 ET = 05:00 UTC
    expect(dayNumber(new Date("2026-12-01T05:00:00Z"))).toBe(1);
    // one second earlier is still Nov 30 in New York
    expect(dayNumber(new Date("2026-12-01T04:59:59Z"))).toBe(0);
  });

  it("uses New York, not UTC, for the date", () => {
    // 11pm ET Dec 1 is already Dec 2 in UTC
    expect(nyDate(new Date("2026-12-02T04:00:00Z"))).toBe("2026-12-01");
  });

  it("counts calendar days across DST changes", () => {
    expect(daysBetween("2027-03-13", "2027-03-15")).toBe(2); // spring forward Mar 14
    expect(daysBetween("2027-11-06", "2027-11-08")).toBe(2); // fall back Nov 7
  });

  it("round-trips day numbers and dates", () => {
    for (const d of [1, 2, 100, 533, 1000]) {
      expect(dayNumber(new Date(`${dateForDay(d)}T17:00:00Z`))).toBe(d);
    }
  });

  it("finds the next midnight in New York, including DST days", () => {
    // winter: midnight ET = 05:00 UTC
    expect(nextRollover(new Date("2026-12-01T15:00:00Z")).toISOString()).toBe("2026-12-02T05:00:00.000Z");
    // summer: midnight ET = 04:00 UTC
    expect(nextRollover(new Date("2027-07-01T15:00:00Z")).toISOString()).toBe("2027-07-02T04:00:00.000Z");
    // the day DST starts (Mar 14 2027): next midnight is Mar 15 00:00 EDT = 04:00 UTC
    expect(nextRollover(new Date("2027-03-14T12:00:00Z")).toISOString()).toBe("2027-03-15T04:00:00.000Z");
    // the day DST ends (Nov 7 2027): next midnight is Nov 8 00:00 EST = 05:00 UTC
    expect(nextRollover(new Date("2027-11-07T12:00:00Z")).toISOString()).toBe("2027-11-08T05:00:00.000Z");
  });
});
