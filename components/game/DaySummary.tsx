"use client";

import { useEffect, useState } from "react";
import { MAX_DAY_POINTS, type Summary } from "@/game/contract";
import { formatValue } from "@/game/format";
import { isYear } from "@/game/question";
import styles from "./game.module.css";

/** Time until the next day's questions, as HH:MM:SS. */
function untilNext(nextDayAt: number, offset: number) {
  const ms = Math.max(0, nextDayAt - (Date.now() + offset));
  const s = Math.floor(ms / 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

/**
 * The end of the day: the total out of 500, how it compares with today's
 * crowd, each question at a glance, and when the next game opens.
 */
export function DaySummary({ summary, offset }: { summary: Summary; offset: number }) {
  const [clock, setClock] = useState(() => untilNext(summary.nextDayAt, offset));
  useEffect(() => {
    const id = setInterval(() => setClock(untilNext(summary.nextDayAt, offset)), 1000);
    return () => clearInterval(id);
  }, [summary.nextDayAt, offset]);

  return (
    <section className={`${styles.box} ${styles.summary}`} data-testid="summary" aria-label="Your day">
      <div className={styles.kicker}>DAY {summary.day} DONE</div>
      <div className={styles.dayTotal}>
        {summary.total}
        <span> / {MAX_DAY_POINTS}</span>
      </div>
      <div className={styles.outcome}>YOU BEAT {summary.beatPct}% OF TODAY&apos;S CROWD.</div>
      <ol className={styles.rounds}>
        {summary.rounds.map((r) => {
          const unit = isYear(r.question) || !r.question.unit ? "" : ` ${r.question.unit.toUpperCase()}`;
          return (
            <li key={r.slot} className={r.busted ? styles.roundBust : ""}>
              <span className={styles.roundName}>
                {r.slot}. {(r.question.short ?? r.question.topic).toUpperCase()}
              </span>
              <span className={styles.roundPts}>+{r.points}</span>
              <span className={styles.roundDetail}>
                {r.value === null ? "NO GUESS" : `YOU ${formatValue(r.value, r.question)}`} · EDGE{" "}
                {formatValue(r.answer, r.question)}
                {unit}
              </span>
            </li>
          );
        })}
      </ol>
      <div className={styles.kicker}>NEXT GAME IN {clock}</div>
    </section>
  );
}
