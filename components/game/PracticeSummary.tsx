"use client";

import type { Round } from "@/game/contract";
import { formatValue } from "@/game/format";
import { isYear } from "@/game/question";
import styles from "./game.module.css";

/** TEMPORARY: the end of an endless test session. Nothing here is saved. */
export function PracticeSummary({ rounds, onAgain }: { rounds: Round[]; onAgain: () => void }) {
  const total = rounds.reduce((a, r) => a + r.points, 0);
  const avg = rounds.length ? Math.round(total / rounds.length) : 0;
  return (
    <section className={`${styles.box} ${styles.summary}`} data-testid="summary" aria-label="Test session">
      <div className={styles.sumCol}>
        <div className={styles.kicker}>TEST MODE · NOT SAVED</div>
        <div className={styles.dayTotal}>
          {total}
          <span> / {rounds.length * 100}</span>
        </div>
        <div className={styles.outcome}>
          {rounds.length} QUESTION{rounds.length === 1 ? "" : "S"}. YOU BEAT {avg}% OF THE CROWD ON AVERAGE.
        </div>
        <ol className={styles.rounds}>
          {rounds.map((r) => {
            const unit = isYear(r.question) || !r.question.unit ? "" : ` ${r.question.unit.toUpperCase()}`;
            return (
              <li key={r.slot} className={r.busted ? styles.roundBust : ""}>
                <span className={styles.roundName}>
                  {r.slot}. {(r.question.short ?? r.question.topic).toUpperCase()}
                </span>
                <span className={styles.roundPts}>
                  +{r.points}
                  <span className={styles.srOnly}>{r.busted ? " (went over)" : " (safe)"}</span>
                </span>
                <span className={styles.roundDetail}>
                  {r.value === null ? "NO GUESS" : `YOU: ${formatValue(r.value, r.question)}`} · ANSWER:{" "}
                  {formatValue(r.answer, r.question)}
                  {unit}
                </span>
              </li>
            );
          })}
        </ol>
        <button type="button" className={styles.next} onClick={onAgain}>
          PLAY AGAIN
        </button>
      </div>
    </section>
  );
}
