/**
 * Scoring. A guess over the answer busts and beats nobody. A safe guess beats
 * every bust plus every safe guess below it. Ties neither beat nor lose.
 *
 * The crowd is a sorted array, so every count is a binary search.
 */

/** Number of values strictly below v. */
export function countBelow(sorted: ArrayLike<number>, v: number): number {
  let lo = 0,
    hi = sorted.length;
  while (lo < hi) {
    const m = (lo + hi) >>> 1;
    if (sorted[m]! < v) lo = m + 1;
    else hi = m;
  }
  return lo;
}

/** Number of values at or below v. */
export function countAtMost(sorted: ArrayLike<number>, v: number): number {
  let lo = 0,
    hi = sorted.length;
  while (lo < hi) {
    const m = (lo + hi) >>> 1;
    if (sorted[m]! <= v) lo = m + 1;
    else hi = m;
  }
  return lo;
}

export const isBust = (guess: number | null, answer: number) => guess === null || guess > answer;

export interface GuessScore {
  busted: boolean;
  /** Crowd guesses this guess beat. */
  beat: number;
  crowdSize: number;
  /** Crowd guesses that stayed at or under the answer. */
  safeCount: number;
  /** 1 = closest safe guess. Null for a bust. Ties share a rank. */
  rank: number | null;
}

export function scoreGuess(crowd: ArrayLike<number>, answer: number, guess: number | null): GuessScore {
  const n = crowd.length;
  const safeCount = countAtMost(crowd, answer);
  if (isBust(guess, answer)) return { busted: true, beat: 0, crowdSize: n, safeCount, rank: null };
  const g = guess as number;
  const busts = n - safeCount;
  return {
    busted: false,
    beat: busts + countBelow(crowd, g),
    crowdSize: n,
    safeCount,
    rank: 1 + safeCount - countAtMost(crowd, g),
  };
}

/**
 * Points for one question: the share of the crowd beaten, 0 to 100. A bust or
 * a timeout scores 0. `exact` is kept for ranking; players see `shown`, and a
 * day's displayed total is the sum of the shown points (so the numbers on
 * screen always add up). Ties on the displayed total are broken by the exact
 * total.
 */
export const MAX_POINTS = 100;

export function questionPoints(s: Pick<GuessScore, "beat" | "crowdSize" | "busted">): {
  exact: number;
  shown: number;
} {
  if (s.busted || s.crowdSize === 0) return { exact: 0, shown: 0 };
  const exact = (MAX_POINTS * s.beat) / s.crowdSize;
  return { exact, shown: Math.round(exact) };
}
