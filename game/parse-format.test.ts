import { describe, expect, it } from "vitest";
import { formatValue, offBy, percent, withUnit } from "./format";
import { parseGuess } from "./parse";

const log = { scale: "log" as const, unit: "meters" };
const year = { scale: "linear" as const, unit: "year" };
const temp = { scale: "linear" as const, unit: "°C" };

describe("parseGuess", () => {
  it("reads plain numbers, commas and shorthand", () => {
    expect(parseGuess("8,849", log)).toBe(8849);
    expect(parseGuess(" 2.5k ", log)).toBe(2500);
    expect(parseGuess("1.2M", log)).toBe(1_200_000);
    expect(parseGuess("12 000", log)).toBe(12000);
  });
  it("refuses junk and non-positive values on log questions", () => {
    expect(parseGuess("", log)).toBeNull();
    expect(parseGuess("abc", log)).toBeNull();
    expect(parseGuess("0", log)).toBeNull();
    expect(parseGuess("-5", log)).toBeNull();
  });
  it("allows negatives on linear questions", () => {
    expect(parseGuess("-40", temp)).toBe(-40);
  });
});

describe("format", () => {
  it("prints values like the game", () => {
    expect(formatValue(8849)).toBe("8,849");
    expect(formatValue(12.345)).toBe("12.3");
    expect(formatValue(0.374)).toBe("0.37");
    expect(formatValue(1969, year)).toBe("1969");
    expect(withUnit(8849, log)).toBe("8,849 meters");
    expect(withUnit(1969, year)).toBe("1969");
  });
  it("says how far off a guess was", () => {
    expect(offBy(8000, 8849, log)).toBe("10% under");
    expect(offBy(9000, 8849, log)).toBe("2% over");
    expect(offBy(8849, 8849, log)).toBe("exact");
    expect(offBy(1965, 1969, year)).toBe("4 years early");
    expect(offBy(1970, 1969, year)).toBe("1 year late");
    expect(offBy(-30, -20, temp)).toBe("10 °C under");
    expect(offBy(null, 1, log)).toBe("no guess");
    expect(percent(1, 3)).toBe(33);
  });
});
