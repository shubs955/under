import { isLinear, type QuestionFacts } from "./question";

/**
 * Reads what a player typed. Accepts commas, spaces and "2.5k" / "1.2m".
 * Log-scale questions need a positive number; linear ones (years,
 * temperatures) may be negative. Returns null for anything else.
 */
export function parseGuess(input: string, q: Pick<QuestionFacts, "scale">): number | null {
  const s = String(input).trim().toLowerCase().replace(/[, _]/g, "");
  const m = s.match(/^(-?\d*\.?\d+)([km]?)$/);
  if (!m) return null;
  const v = parseFloat(m[1]!) * (m[2] === "k" ? 1e3 : m[2] === "m" ? 1e6 : 1);
  if (!Number.isFinite(v)) return null;
  if (!isLinear(q) && v <= 0) return null;
  return v;
}
