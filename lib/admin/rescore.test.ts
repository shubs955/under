import { describe, expect, it } from "vitest";
import type { StoredQuestion } from "@/lib/run/service";
import { rescoreDay, type DayGuess } from "./rescore";

const q = (id: string, answer: number, voided = false): StoredQuestion => ({
  id,
  answer,
  voided,
  text: id,
  short: null,
  topic: "T",
  unit: null,
  scale: "log",
  difficulty: 2,
  spread: null,
});

const day = [q("AAA-0001", 100), q("AAA-0002", 50), q("AAA-0003", 10), q("AAA-0004", 1000), q("AAA-0005", 5)];
const SIZE = 200;

describe("rescoreDay", () => {
  const guesses: DayGuess[] = [
    { id: "g1", runId: "r1", questionId: "AAA-0001", value: 120, points: 0, exact: 0 }, // a bust at 100
    { id: "g2", runId: "r2", questionId: "AAA-0001", value: 90, points: 60, exact: 60.4 },
    { id: "h1", runId: "r1", questionId: "AAA-0002", value: 40, points: 30, exact: 30 },
  ];
  const runs = [
    { id: "r1", finished: true },
    { id: "r2", finished: false },
  ];

  it("fixing an answer upward turns a bust into a safe guess and updates the run total", () => {
    const fixed = day.map((x) => (x.id === "AAA-0001" ? { ...x, answer: 130 } : x));
    const r = rescoreDay(fixed, "AAA-0001", guesses, runs, SIZE);
    const g1 = r.guesses.find((g) => g.id === "g1")!;
    expect(g1.busted).toBe(false);
    expect(g1.points).toBeGreaterThan(0);
    expect(g1.crowd).toBe(SIZE + 1);
    const r1 = r.runs.find((x) => x.id === "r1")!;
    expect(r1.points).toBe(g1.points + 30); // the other question keeps its stored points
    expect(r1.rank).toBeGreaterThanOrEqual(1);
    expect(r.runs.find((x) => x.id === "r2")!.rank).toBeNull(); // unfinished runs aren't ranked
    expect(r.seeds.length).toBe(SIZE);
  });

  it("a higher safe guess never scores below a lower one", () => {
    const r = rescoreDay(day, "AAA-0001", guesses, runs, SIZE);
    const g2 = r.guesses.find((g) => g.id === "g2")!;
    expect(g2.busted).toBe(false);
    const low = rescoreDay(day, "AAA-0001", [{ ...guesses[1]!, value: 10 }], runs, SIZE).guesses[0]!;
    expect(g2.exact).toBeGreaterThan(low.exact);
  });

  it("voiding a question scores it 0 for players and bots", () => {
    const voided = day.map((x) => (x.id === "AAA-0001" ? { ...x, voided: true } : x));
    const r = rescoreDay(voided, "AAA-0001", guesses, runs, SIZE);
    expect(r.guesses.every((g) => g.points === 0 && g.exact === 0)).toBe(true);
    const before = rescoreDay(day, "AAA-0001", guesses, runs, SIZE);
    const sum = (b: { points: number }[]) => b.reduce((a, x) => a + x.points, 0);
    expect(sum(r.bots)).toBeLessThan(sum(before.bots));
    expect(r.bots.every((b) => b.points <= 400)).toBe(true); // four questions left
  });
});
