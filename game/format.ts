import { isLinear, isYear, type QuestionFacts } from "./question";

type Q = Pick<QuestionFacts, "unit" | "scale">;

/** A number the way the game prints it: 8,849 · 12.5 · 0.37 · 1969. */
export function formatValue(v: number, q?: Pick<QuestionFacts, "unit">): string {
  if (q && isYear(q)) return String(Math.round(v));
  const a = Math.abs(v);
  if (a >= 100) return Math.round(v).toLocaleString("en-US");
  if (a >= 10) return (+v.toFixed(1)).toLocaleString("en-US");
  return (+v.toFixed(2)).toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function withUnit(v: number, q: Q): string {
  return isYear(q) || !q.unit ? formatValue(v, q) : `${formatValue(v, q)} ${q.unit}`;
}

/** How far off a guess was, in words: "12% under", "3 years late", "exact". */
export function offBy(guess: number | null, answer: number, q: Q): string {
  if (guess === null) return "no guess";
  if (guess === answer) return "exact";
  if (isLinear(q)) {
    const d = answer - guess,
      a = Math.abs(d);
    if (isYear(q)) return `${formatValue(a, q)} year${a === 1 ? "" : "s"} ${d > 0 ? "early" : "late"}`;
    return `${formatValue(a, q)}${q.unit ? ` ${q.unit}` : ""} ${d > 0 ? "under" : "over"}`;
  }
  const pct = guess < answer ? 1 - guess / answer : guess / answer - 1;
  const p = Math.round(pct * 100);
  return `${p === 0 ? "under 1" : p}% ${guess < answer ? "under" : "over"}`;
}

/** Share of the crowd beaten, as a whole percent. */
export const percent = (beat: number, size: number) => (size ? Math.round((beat / size) * 100) : 0);
