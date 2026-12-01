import { countAtMost } from "./score";

/**
 * The crowd hill: the shape of everyone's guesses, as a smoothed density in a
 * fixed number of columns. Sent instead of raw guesses, so the browser gets
 * the picture and none of the data behind it.
 */
export interface CrowdHill {
  /** Heights 0..1, left to right. */
  density: number[];
  /** Where the answer and the guess sit across the hill, 0..1. */
  answerAt: number;
  youAt: number | null;
  /** Share of the crowd that went over, whole percent. */
  wentOver: number;
}

export const HILL_COLUMNS = 96;

export function crowdHill(
  sorted: ArrayLike<number>,
  answer: number,
  guess: number | null,
  scale: "log" | "linear",
  span: number,
): CrowdHill {
  const g = guess ?? answer;
  const tx = scale === "log" ? (v: number) => Math.log(Math.max(v, 1e-9)) : (v: number) => v;
  let lo: number, hi: number;
  if (scale === "log") {
    lo = tx(Math.min(answer / 3.2, Math.max(g, 1e-9) * 0.85));
    hi = tx(Math.max(answer * 1.7, g * 1.12));
  } else {
    lo = Math.min(answer - 2.2 * span, g - 0.2 * span);
    hi = Math.max(answer + 1.2 * span, g + 0.2 * span);
  }
  const fine = 200;
  const raw = new Array<number>(fine).fill(0);
  for (let i = 0; i < sorted.length; i++) {
    const k = Math.floor(((tx(sorted[i]!) - lo) / (hi - lo)) * fine);
    if (k >= 0 && k < fine) raw[k]! += 1;
  }
  const smooth = raw.map((_, i) => {
    let a = 0,
      w = 0;
    for (let k = -16; k <= 16; k++) {
      const j = i + k;
      if (j < 0 || j >= fine) continue;
      const wt = Math.exp(-(k * k) / 70);
      a += raw[j]! * wt;
      w += wt;
    }
    return a / w;
  });
  const cols = Array.from({ length: HILL_COLUMNS }, (_, c) => {
    const from = Math.floor((c / HILL_COLUMNS) * fine),
      to = Math.floor(((c + 1) / HILL_COLUMNS) * fine);
    let m = 0;
    for (let i = from; i < Math.max(to, from + 1); i++) m = Math.max(m, smooth[i]!);
    return m;
  });
  const max = Math.max(...cols) || 1;
  const at = (v: number) => Math.round(Math.max(0, Math.min(1, (tx(v) - lo) / (hi - lo))) * 1e4) / 1e4;
  const n = sorted.length;
  return {
    density: cols.map((v) => Math.round((v / max) * 1000) / 1000),
    answerAt: at(answer),
    youAt: guess === null ? null : at(guess),
    wentOver: n ? Math.round((100 * (n - countAtMost(sorted, answer))) / n) : 0,
  };
}
