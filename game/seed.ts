import { normal, rngFor } from "./rng";
import { difficultySpread, isLinear, isYear, type QuestionFacts } from "./question";

/**
 * The seed crowd: synthetic guesses every player is scored against, so the
 * first player of the day still lands in a full room. Same model as the
 * prototype's bots: four guessing styles (sharp, cautious, lowballer, gambler),
 * spread scaled by difficulty, values rounded the way people round.
 *
 * Output is keyed by (question id, model version) and golden-tested. Any
 * change to this file that moves a value needs a new SEED_MODEL_VERSION.
 */
export const SEED_MODEL_VERSION = "seed-v1";
export const SEED_CROWD_SIZE = 22_859;

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Seed guesses for one question, sorted ascending. */
export function seedCrowd(
  q: QuestionFacts,
  size: number = SEED_CROWD_SIZE,
  version: string = SEED_MODEL_VERSION,
): Float64Array {
  return seedValues(q, size, version).sort();
}

/**
 * Seed guesses in bot order: value i is bot i's guess. Bots keep their
 * index across the day's five questions, so each has a full day's score.
 */
export function seedValues(
  q: QuestionFacts,
  size: number = SEED_CROWD_SIZE,
  version: string = SEED_MODEL_VERSION,
): Float64Array {
  const r = rngFor(q.id, version);
  const g = () => normal(r);
  const m = difficultySpread(q.difficulty);
  const T = q.answer;
  const out = new Float64Array(size);

  if (isLinear(q)) {
    const S = (q.spread ?? Math.max(1, Math.abs(T) * 0.1)) * m;
    const bias = clamp(g() * 0.4, -0.5, 0.5);
    const step = isYear(q) ? 1 : S > 50 ? 10 : S > 15 ? 5 : 1;
    for (let i = 0; i < size; i++) {
      const p = r();
      let sig: number, sh: number;
      if (p < 0.2)
        [sig, sh] = [0.35, -Math.abs(0.2 + 0.15 * g())]; // sharp
      else if (p < 0.62)
        [sig, sh] = [0.9, -Math.abs(0.5 + 0.3 * g())]; // cautious
      else if (p < 0.84)
        [sig, sh] = [0.9, -Math.abs(1.4 + 0.5 * g())]; // lowballer
      else [sig, sh] = [0.8, 0.15 + 0.4 * g()]; // gambler
      const v = T + S * (bias + sig * g() + sh);
      const st = isYear(q) && S > 10 && r() < 0.3 ? 5 : step;
      out[i] = Math.round(v / st) * st;
    }
  } else {
    const bias = clamp(g() * 0.2, -0.2, 0.2);
    const intish = Number.isInteger(T) && T < 100;
    const nice = (x: number) => {
      if (intish) return Math.max(1, Math.round(x));
      const d = r() < 0.55 ? 2 : 3;
      const p = Math.pow(10, Math.floor(Math.log10(x)) - d + 1);
      const v = Math.round(x / p) * p;
      return v > 0 ? +v.toPrecision(6) : +x.toPrecision(2);
    };
    for (let i = 0; i < size; i++) {
      const p = r();
      let sig: number, sh: number;
      if (p < 0.2) [sig, sh] = [0.14, -Math.abs(0.06 + 0.05 * g())];
      else if (p < 0.62) [sig, sh] = [0.42, -Math.abs(0.14 + 0.1 * g())];
      else if (p < 0.84) [sig, sh] = [0.4, -Math.abs(0.45 + 0.2 * g())];
      else [sig, sh] = [0.35, 0.06 + 0.12 * g()];
      out[i] = nice(T * Math.exp(m * (bias + sig * g()) + sh));
    }
  }
  return out;
}

/**
 * Evenly spaced quantiles of a sorted crowd: a small, honest picture of how
 * the crowd guessed, sent to the browser only after a guess locks.
 */
export function crowdSample(sorted: Float64Array, count: number): number[] {
  if (sorted.length === 0 || count <= 0) return [];
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const at = Math.min(sorted.length - 1, Math.floor(((i + 0.5) / count) * sorted.length));
    out.push(sorted[at]!);
  }
  return out;
}
