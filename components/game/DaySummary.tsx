"use client";

import { useCallback, useEffect, useState } from "react";
import { MAX_DAY_POINTS, type Leaderboard, type Summary } from "@/game/contract";
import { formatValue } from "@/game/format";
import { isYear } from "@/game/question";
import { shareText, squares } from "@/game/share";
import { getLeaderboard, PlayApiError, saveInitials } from "./api";
import { sound } from "./sound";
import styles from "./game.module.css";

/** Time until the next day's questions, as HH:MM:SS. */
function untilNext(nextDayAt: number, offset: number) {
  const ms = Math.max(0, nextDayAt - (Date.now() + offset));
  const s = Math.floor(ms / 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

/**
 * The end of the day: the total out of 500, the day at a glance, initials
 * for the board, today's leaderboard (house bots and players), the share
 * card and when the next game opens.
 */
export function DaySummary({ summary, offset }: { summary: Summary; offset: number }) {
  const [clock, setClock] = useState(() => untilNext(summary.nextDayAt, offset));
  const [initials, setInitials] = useState(summary.initials);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [initialsError, setInitialsError] = useState<string | null>(null);
  const [board, setBoard] = useState<Leaderboard | null>(null);
  const [shared, setShared] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setClock(untilNext(summary.nextDayAt, offset)), 1000);
    return () => clearInterval(id);
  }, [summary.nextDayAt, offset]);

  const loadBoard = useCallback(() => {
    getLeaderboard()
      .then(setBoard)
      .catch(() => setBoard(null));
  }, []);
  useEffect(loadBoard, [loadBoard]);

  const submitInitials = async () => {
    if (!/^[A-Z]{3}$/.test(draft)) {
      setInitialsError("THREE LETTERS, A TO Z.");
      return;
    }
    setSaving(true);
    setInitialsError(null);
    try {
      const r = await saveInitials(draft);
      setInitials(r.initials);
      sound().safe();
      loadBoard();
    } catch (e) {
      setInitialsError(
        (e instanceof PlayApiError ? e.message : "Couldn't save that. Try again.").toUpperCase(),
      );
    } finally {
      setSaving(false);
    }
  };

  const share = async () => {
    const url = `${window.location.origin}/r/${summary.runId}`;
    const text = shareText(summary, url);
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setShared("COPIED! PASTE IT ANYWHERE.");
    } catch {
      setShared("COULDN'T COPY. SELECT THE CARD TEXT INSTEAD.");
    }
  };

  return (
    <section className={`${styles.box} ${styles.summary}`} data-testid="summary" aria-label="Your day">
      <div className={styles.sumCol}>
        <div className={styles.kicker}>DAY {summary.day} DONE</div>
        <div className={styles.dayTotal}>
          {summary.total}
          <span> / {MAX_DAY_POINTS}</span>
        </div>
        <div className={styles.outcome}>YOU BEAT {summary.beatPct}% OF TODAY&apos;S CROWD.</div>
        <div className={styles.statsRow}>
          <span>
            BOARD <b>#{summary.rank.toLocaleString("en-US")}</b>
          </span>
          <span>
            STREAK <b>{summary.streak}</b>
            {summary.bestStreak > summary.streak ? ` · BEST ${summary.bestStreak}` : ""}
          </span>
        </div>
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
        <div className={styles.shareRow}>
          <span className={styles.squares} aria-label="Your day in squares">
            {squares(summary.rounds)}
          </span>
          <button type="button" className={styles.next} onClick={() => void share()}>
            SHARE
          </button>
        </div>
        {shared ? <div className={styles.kicker}>{shared}</div> : null}
      </div>

      <div className={styles.sumCol}>
        {initials ? null : (
          <form
            className={styles.initialsForm}
            onSubmit={(e) => {
              e.preventDefault();
              void submitInitials();
            }}
          >
            <label htmlFor="initials" className={styles.kicker}>
              PUT YOUR INITIALS ON THE BOARD
            </label>
            <div className={styles.row}>
              <input
                id="initials"
                className={styles.initialsInput}
                value={draft}
                onChange={(e) => {
                  setInitialsError(null);
                  setDraft(
                    e.target.value
                      .toUpperCase()
                      .replace(/[^A-Z]/g, "")
                      .slice(0, 3),
                  );
                }}
                placeholder="AAA"
                maxLength={3}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                size={3}
              />
              <button type="submit" className={styles.lock} disabled={saving || draft.length !== 3}>
                SAVE
              </button>
            </div>
            {initialsError ? <div className={`${styles.kicker} ${styles.warn}`}>{initialsError}</div> : null}
          </form>
        )}

        <div className={styles.kicker}>TODAY&apos;S BOARD</div>
        <ol className={styles.board} data-testid="board">
          {board ? (
            [...board.top, ...(board.you ? [board.you] : [])].map((r, i) => (
              <li key={i} className={r.you ? styles.boardYou : ""}>
                <span>{r.rank.toLocaleString("en-US")}.</span>
                <span>{r.you ? (initials ?? "YOU") : r.initials}</span>
                <span>{r.points}</span>
              </li>
            ))
          ) : (
            <li>
              <span />
              <span>LOADING…</span>
              <span />
            </li>
          )}
        </ol>
        <div className={styles.fine}>THE BOARD MIXES REAL PLAYERS AND HOUSE BOTS.</div>
        <div className={styles.kicker}>NEXT GAME IN {clock}</div>
      </div>
    </section>
  );
}
