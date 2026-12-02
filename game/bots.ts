import { hash32 } from "./rng";
import { countAtMost, countBelow } from "./score";

/**
 * The house bots' day. Bot i's guess on each question is seed i (see
 * seedValues), scored the way a player is: share of the other seeds beaten,
 * 0..100 per question. Totals feed the leaderboard and every player's rank.
 */
export interface BotDay {
  /** Displayed total per bot (sum of whole points per question). */
  points: Int32Array;
  /** Exact total per bot, for ranking. */
  exact: Float64Array;
}

export function botDay(questions: { values: Float64Array; answer: number }[], size?: number): BotDay {
  const n = size ?? questions[0]?.values.length ?? 0;
  const points = new Int32Array(n),
    exact = new Float64Array(n);
  for (const { values, answer } of questions) {
    if (values.length !== n) throw new Error("every question needs the same number of seeds");
    const sorted = Float64Array.from(values).sort();
    const others = n - 1;
    if (others <= 0) continue;
    const safe = countAtMost(sorted, answer);
    for (let i = 0; i < n; i++) {
      const v = values[i]!;
      if (v > answer) continue; // a bust scores 0
      const busts = n - safe; // all other seeds that went over (this one didn't)
      const beat = busts + countBelow(sorted, v);
      const e = (100 * beat) / others;
      exact[i]! += e;
      points[i]! += Math.round(e);
    }
  }
  return { points, exact };
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Three arcade initials for bot i on a day, steady all day, never a blocked combination. */
export function botInitials(day: number, i: number, blocked: ReadonlySet<string> = new Set()): string {
  for (let salt = 0; ; salt++) {
    const h = hash32(`bot|${day}|${i}|${salt}`);
    const s = LETTERS[h % 26]! + LETTERS[(h >>> 8) % 26]! + LETTERS[(h >>> 16) % 26]!;
    if (!blocked.has(s)) return s;
  }
}
