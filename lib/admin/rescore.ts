import { botDay } from "@/game/bots";
import { countAtMost, countBelow, isBust, questionPoints } from "@/game/score";
import { seedCrowd, seedValues } from "@/game/seed";
import type { StoredQuestion } from "@/lib/run/service";

/**
 * Rescoring a day after an admin fixes an answer or voids a question. Pure:
 * it takes the day as it is stored and returns every row that changes.
 *
 * Only the target question's guesses are rescored, as if the corrected
 * question had been asked all along: its seed crowd is regenerated from the
 * corrected answer and each player is compared with every other player's
 * guess on it. Run totals, ranks and the house bots follow from that.
 */

export interface DayGuess {
  id: string;
  runId: string;
  questionId: string;
  value: number | null;
  points: number;
  exact: number;
}

export interface Rescore {
  seeds: Float64Array; // the target question's new sorted seed crowd
  guesses: { id: string; busted: boolean; beat: number; crowd: number; points: number; exact: number }[];
  runs: { id: string; points: number; exact: number; rank: number | null; percentile: number | null }[];
  bots: { i: number; points: number; exact: number }[];
}

export function rescoreDay(
  questions: StoredQuestion[],
  targetId: string,
  guesses: DayGuess[],
  runs: { id: string; finished: boolean }[],
  size: number,
): Rescore {
  const target = questions.find((q) => q.id === targetId);
  if (!target) throw new Error(`${targetId} isn't on this day`);
  const A = target.answer;
  const seeds = seedCrowd(target, size);
  const seedBusts = size - countAtMost(seeds, A);

  const onTarget = guesses.filter((g) => g.questionId === targetId);
  const realBusts = onTarget.filter((g) => isBust(g.value, A)).length;
  const safeValues = onTarget
    .filter((g) => !isBust(g.value, A))
    .map((g) => g.value as number)
    .sort((a, b) => a - b);

  const changed = new Map<string, { points: number; exact: number }>();
  const outGuesses = onTarget.map((g) => {
    const busted = isBust(g.value, A);
    const crowd = size + onTarget.length - 1;
    // Everyone else who went over, plus every safe guess below this one (seeds and players).
    const beat = busted
      ? 0
      : seedBusts + countBelow(seeds, g.value!) + realBusts + countBelow(safeValues, g.value!);
    const pts = target.voided ? { shown: 0, exact: 0 } : questionPoints({ busted, beat, crowdSize: crowd });
    changed.set(g.id, { points: pts.shown, exact: pts.exact });
    return { id: g.id, busted, beat, crowd, points: pts.shown, exact: pts.exact };
  });

  // House bots, over every question still in play.
  const live = questions.filter((q) => !q.voided);
  const bd = botDay(
    live.map((q) => ({ values: seedValues(q, size), answer: q.answer })),
    size,
  );
  const bots = Array.from(bd.points, (points, i) => ({ i, points, exact: bd.exact[i]! }));
  const botExact = Float64Array.from(bd.exact).sort();

  // Run totals from the stored guesses, with the target's new scores.
  const totals = new Map(runs.map((r) => [r.id, { points: 0, exact: 0 }]));
  for (const g of guesses) {
    const t = totals.get(g.runId);
    if (!t) continue;
    const c = changed.get(g.id) ?? g;
    t.points += c.points;
    t.exact += c.exact;
  }
  const finishedExact = runs.filter((r) => r.finished).map((r) => totals.get(r.id)!.exact);
  const field = size + finishedExact.length;
  const others = Math.max(1, field - 1);
  const outRuns = runs.map((r) => {
    const t = totals.get(r.id)!;
    if (!r.finished) return { id: r.id, points: t.points, exact: t.exact, rank: null, percentile: null };
    const above = size - countAtMost(botExact, t.exact) + finishedExact.filter((e) => e > t.exact).length;
    return {
      id: r.id,
      points: t.points,
      exact: t.exact,
      rank: above + 1,
      percentile: Math.round((10000 * (others - above)) / others) / 100,
    };
  });

  return { seeds, guesses: outGuesses, runs: outRuns, bots };
}
