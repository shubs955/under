"use client";

import { useCallback, useEffect, useState } from "react";
import { formatValue } from "@/game/format";
import styles from "./admin.module.css";

type Q = {
  id: string;
  text: string;
  short: string | null;
  unit: string | null;
  answer: number;
  voided: boolean;
  locked: number;
  busts: number;
  avgPoints: number | null;
};
type Overview = {
  today: number;
  day: number;
  runs: number;
  finished: number;
  questions: Q[];
  players: {
    runId: string;
    playerId: string;
    initials: string | null;
    points: number | null;
    rank: number | null;
  }[];
  log: { at: string; action: string; payload: Record<string, unknown> }[];
};

async function call<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(json?.message ?? `HTTP ${res.status}`), { status: res.status });
  return json as T;
}

/** The admin page: today's questions with answers, corrections, initials moderation and the action log. */
export function AdminPanel() {
  const [data, setData] = useState<Overview | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [key, setKey] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [fix, setFix] = useState<Record<string, string>>({});

  const load = useCallback(async (d: number | null) => {
    try {
      const o = await call<Overview>(`/api/v1/admin/day${d ? `?day=${d}` : ""}`);
      setData(o);
      setDay(o.day);
      setSignedIn(true);
    } catch (e) {
      if ((e as { status?: number }).status === 404) setSignedIn(false);
      else setMsg((e as Error).message);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load(null);
  }, [load]);

  const act = async (label: string, path: string, body: unknown) => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await call<Record<string, unknown>>(path, body);
      setMsg(`${label}: done ${JSON.stringify(r)}`);
      await load(day);
    } catch (e) {
      setMsg(`${label}: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  if (signedIn === null) return <main className={styles.page}>Loading…</main>;
  if (!signedIn)
    return (
      <main className={styles.page}>
        <h1>Under admin</h1>
        <form
          className={styles.row}
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await call("/api/v1/admin/login", { key });
              setKey("");
              await load(null);
            } catch (err) {
              setMsg((err as Error).message);
            }
          }}
        >
          <input
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Admin key"
            autoComplete="current-password"
            aria-label="Admin key"
          />
          <button type="submit">Sign in</button>
        </form>
        {msg ? <p className={styles.msg}>{msg}</p> : null}
      </main>
    );

  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <h1>Under admin</h1>
        <div className={styles.row}>
          <button type="button" onClick={() => void load((day ?? 2) - 1)} disabled={busy || (day ?? 1) <= 1}>
            ← Day
          </button>
          <strong>
            Day {data?.day}
            {data && data.day === data.today ? " (today)" : ""}
          </strong>
          <button type="button" onClick={() => void load((day ?? 0) + 1)} disabled={busy}>
            Day →
          </button>
          <button
            type="button"
            onClick={async () => {
              await call("/api/v1/admin/logout", {});
              setSignedIn(false);
            }}
          >
            Sign out
          </button>
        </div>
      </header>

      {msg ? <p className={styles.msg}>{msg}</p> : null}

      {data ? (
        <>
          <p>
            {data.runs} runs started, {data.finished} finished.
          </p>
          <h2>Questions</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Question</th>
                <th>Answer</th>
                <th>Guesses</th>
                <th>Went over</th>
                <th>Avg pts</th>
                <th>Correct the answer</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data.questions.map((q, i) => (
                <tr key={q.id} className={q.voided ? styles.voided : ""}>
                  <td>{i + 1}</td>
                  <td>
                    <div className={styles.id}>
                      {q.id}
                      {q.voided ? " · VOIDED" : ""}
                    </div>
                    {q.text}
                  </td>
                  <td>
                    {formatValue(q.answer, q)}
                    {q.unit && q.unit !== "year" ? ` ${q.unit}` : ""}
                  </td>
                  <td>{q.locked}</td>
                  <td>{q.locked ? `${Math.round((100 * q.busts) / q.locked)}%` : "–"}</td>
                  <td>{q.avgPoints ?? "–"}</td>
                  <td>
                    <form
                      className={styles.row}
                      onSubmit={(e) => {
                        e.preventDefault();
                        const v = Number((fix[q.id] ?? "").replace(/,/g, ""));
                        if (!Number.isFinite(v) || fix[q.id] === undefined || fix[q.id] === "") return;
                        if (!confirm(`Change ${q.id} from ${q.answer} to ${v} and rescore day ${data.day}?`))
                          return;
                        void act(`Fix ${q.id}`, "/api/v1/admin/fix", {
                          day: data.day,
                          questionId: q.id,
                          answer: v,
                        });
                      }}
                    >
                      <input
                        inputMode="decimal"
                        value={fix[q.id] ?? ""}
                        onChange={(e) => setFix({ ...fix, [q.id]: e.target.value })}
                        placeholder="New answer"
                        aria-label={`New answer for ${q.id}`}
                        size={10}
                      />
                      <button type="submit" disabled={busy}>
                        Fix + rescore
                      </button>
                    </form>
                  </td>
                  <td>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        const verb = q.voided ? "Restore" : "Void";
                        if (!confirm(`${verb} ${q.id} for day ${data.day} and rescore everyone?`)) return;
                        void act(`${verb} ${q.id}`, "/api/v1/admin/void", {
                          day: data.day,
                          questionId: q.id,
                          voided: !q.voided,
                        });
                      }}
                    >
                      {q.voided ? "Restore" : "Void"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2>Players on the board</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Initials</th>
                <th>Points</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data.players.length === 0 ? (
                <tr>
                  <td colSpan={4}>No finished players yet.</td>
                </tr>
              ) : (
                data.players.map((p) => (
                  <tr key={p.runId}>
                    <td>{p.rank?.toLocaleString("en-US") ?? "–"}</td>
                    <td>{p.initials ?? "–"}</td>
                    <td>{p.points}</td>
                    <td className={styles.row}>
                      {p.initials ? (
                        <>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void act(`Clear ${p.initials}`, "/api/v1/admin/initials", {
                                playerId: p.playerId,
                                block: false,
                              })
                            }
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => {
                              if (!confirm(`Clear ${p.initials} and block it for everyone?`)) return;
                              void act(`Block ${p.initials}`, "/api/v1/admin/initials", {
                                playerId: p.playerId,
                                block: true,
                              });
                            }}
                          >
                            Clear + block
                          </button>
                        </>
                      ) : null}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <h2>Recent admin actions</h2>
          <ul className={styles.log}>
            {data.log.length === 0 ? <li>None yet.</li> : null}
            {data.log.map((l, i) => (
              <li key={i}>
                <time>{new Date(l.at).toLocaleString()}</time> <strong>{l.action}</strong>{" "}
                <code>{JSON.stringify(l.payload)}</code>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </main>
  );
}
