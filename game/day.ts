/**
 * Day math. A "game day" starts at midnight America/New_York for everyone.
 * Day 1 is the launch date. All functions are pure: pass `now` in.
 */

export const GAME_TIME_ZONE = "America/New_York";

/** Launch date as a calendar date in New York. Day 1 = this date. */
export const LAUNCH_DATE = "2026-12-01";

/** Calendar date (YYYY-MM-DD) in New York for an instant. */
export function nyDate(now: Date): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: GAME_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Whole days between two YYYY-MM-DD calendar dates (b - a). DST-proof. */
export function daysBetween(a: string, b: string): number {
  const toUtc = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(b) - toUtc(a)) / 86_400_000);
}

/** Day number for an instant. Day 1 is LAUNCH_DATE; before launch returns <= 0. */
export function dayNumber(now: Date, launchDate: string = LAUNCH_DATE): number {
  return daysBetween(launchDate, nyDate(now)) + 1;
}

/** Calendar date for a given day number. */
export function dateForDay(day: number, launchDate: string = LAUNCH_DATE): string {
  const [y, m, d] = launchDate.split("-").map(Number);
  const t = Date.UTC(y, m - 1, d) + (day - 1) * 86_400_000;
  return new Date(t).toISOString().slice(0, 10);
}

/** Offset of New York from UTC in minutes at an instant (e.g. -300 in winter). */
function nyOffsetMinutes(at: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: GAME_TIME_ZONE,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(at);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  );
  return Math.round((asUtc - at.getTime()) / 60_000);
}

/** The instant the next game day starts (next midnight in New York). */
export function nextRollover(now: Date): Date {
  const tomorrow = dateForDay(2, nyDate(now));
  const [y, m, d] = tomorrow.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d); // midnight UTC on that date
  // Midnight NY = midnight UTC minus NY offset. Offset taken at the guess, then
  // re-checked once, which handles a DST change landing between the two.
  let t = guess - nyOffsetMinutes(new Date(guess)) * 60_000;
  t = guess - nyOffsetMinutes(new Date(t)) * 60_000;
  return new Date(t);
}
