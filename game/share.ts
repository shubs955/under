/**
 * The share card. Emoji squares say how each question went without giving
 * away any answer, so a shared result never spoils the day for anyone.
 */

export interface ShareRound {
  points: number;
  busted: boolean;
}

/** 🟥 went over · 🟩 75+ · 🟨 40+ · ⬜ under 40 (safe but short). */
export function square(r: ShareRound): string {
  if (r.busted) return "🟥";
  if (r.points >= 75) return "🟩";
  if (r.points >= 40) return "🟨";
  return "⬜";
}

export function squares(rounds: ShareRound[]): string {
  return rounds.map(square).join("");
}

export function shareText(
  s: { day: number; total: number; beatPct: number; rounds: ShareRound[]; streak?: number },
  url: string,
): string {
  const lines = [`Under #${s.day}`, squares(s.rounds), `${s.total}/500 · beat ${s.beatPct}% of the crowd`];
  if (s.streak && s.streak > 1) lines.push(`${s.streak}-day streak`);
  lines.push(url);
  return lines.join("\n");
}
