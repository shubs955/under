"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GuessResponse, Round, ShowResponse, Summary } from "@/game/contract";
import { formatValue, percent } from "@/game/format";
import { parseGuess } from "@/game/parse";
import { isLinear, isYear } from "@/game/question";
import {
  finishDay,
  getState,
  lockGuess,
  PlayApiError,
  practiceGuess,
  practiceShow,
  showQuestion,
} from "./api";
import { PracticeSummary } from "./PracticeSummary";
import { preloadTurnstile, turnstileToken } from "./turnstile";
import { DaySummary } from "./DaySummary";
import { CrowdHill } from "./CrowdHill";
import { LakeScene } from "./scene";
import { sound } from "./sound";
import styles from "./game.module.css";
import { Wordmark } from "@/components/Wordmark";

type Phase = "loading" | "ready" | "guess" | "locked" | "result" | "summary" | "error";

const WIDE = 700; // px: at or above this, type on the keyboard; below, use the number pad
/** Where the +points flash appears, as a share of screen height (matches .flash in the CSS). */
const FLASH_Y = 0.28;
const SHORT = 760; // px: phones shorter than this get the compact number pad
/** Height of the number pad panel; must match game.module.css. */
const padHeight = (H: number) => (H < SHORT ? 273 : 314);

function loadImage(src: string) {
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  return img;
}

/** Digits typed so far, shown with thousands separators (none for years). */
function pretty(raw: string, year = false): string {
  if (!raw) return "";
  if (year) return raw;
  const neg = raw.startsWith("-");
  const body = neg ? raw.slice(1) : raw;
  const [int = "", dec] = body.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "-" : "") + grouped + (dec !== undefined ? "." + dec : "");
}

/** TEMPORARY test mode: the key comes from /practice?key=… once, then lives in this browser. */
function practiceKey(): string {
  const url = new URL(window.location.href);
  const k = url.searchParams.get("key");
  if (k) {
    try {
      localStorage.setItem("under:practiceKey", k);
    } catch {}
    url.searchParams.delete("key");
    window.history.replaceState(null, "", url.toString());
    return k;
  }
  try {
    return localStorage.getItem("under:practiceKey") ?? "";
  } catch {
    return "";
  }
}

export function Game({ practice = false }: { practice?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const sceneRef = useRef<LakeScene | null>(null);
  const offsetRef = useRef(0); // server clock minus browser clock, ms
  const lockingRef = useRef(false);
  const pKeyRef = useRef(""); // test mode only
  const seenRef = useRef<string[]>([]);
  const [pRounds, setPRounds] = useState<Round[]>([]);

  const [wide, setWide] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const [slot, setSlot] = useState(1);
  const [show, setShow] = useState<ShowResponse | null>(null);
  const [typed, setTyped] = useState("");
  const [left, setLeft] = useState(20);
  const [result, setResult] = useState<GuessResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warn, setWarn] = useState<string | null>(null);
  const [pixelFont, setPixelFont] = useState("monospace");
  // Running score: `total` is what the HUD shows (it ticks up); `banked` is the real total.
  const [total, setTotal] = useState(0);
  const [banked, setBanked] = useState(0);
  const [flash, setFlash] = useState<{
    pts: number;
    busted: boolean;
    dx: number;
    dy: number;
    key: number;
  } | null>(null);
  const [bump, setBump] = useState(false);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [slots, setSlots] = useState(5);
  const [clockOffset, setClockOffset] = useState(0); // for the summary's countdown

  const q = show?.question ?? null;

  // ----- scene: create once, keep sized to the window, animate every frame -----
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pixelFont = getComputedStyle(canvas).getPropertyValue("--font-pixel").trim() || "monospace";
    setPixelFont(pixelFont);
    const scene = new LakeScene(
      canvas,
      { lake: loadImage("/art/lake.png"), hero: loadImage("/art/hero.png") },
      pixelFont,
    );
    sceneRef.current = scene;
    scene.onEvent = (e) => {
      // Sound must never stop the game: a failure here would kill the animation loop.
      try {
        if (e.kind === "rumble") sound().rumble(e.seconds);
        else if (e.kind === "crumble") sound().crumble(e.seconds);
        else sound().fall();
      } catch (err) {
        console.warn("sound", err);
      }
    };
    setSoundOn(sound().on);
    if (!practice) preloadTurnstile();
    // Browsers allow audio only after a gesture: wake it on the first tap or key.
    const wake = () => {
      sound().unlock();
      sound().music();
    };
    window.addEventListener("pointerdown", wake, { once: true });
    window.addEventListener("keydown", wake, { once: true });

    const fit = () => {
      const W = window.innerWidth,
        H = window.innerHeight;
      const isWide = W >= WIDE;
      setWide(isWide);
      const groundY = isWide ? Math.round(H * 0.7) : Math.max(260, H - padHeight(H) - (H < SHORT ? 48 : 64));
      scene.resize(W, H, groundY, !isWide);
    };
    fit();
    window.addEventListener("resize", fit);

    let raf = 0,
      last = 0;
    const loop = (ts: number) => {
      // Cap a long frame (tab switch) but let slow phones keep real time.
      const dt = Math.min(0.1, (ts - (last || ts)) / 1000);
      last = ts;
      scene.step(dt);
      scene.draw(ts / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      sceneRef.current = null;
    };
  }, [practice]);

  // ----- show a question (starts its server timer) -----
  const load = useCallback(
    async (n: number) => {
      setPhase("loading");
      setTyped("");
      setResult(null);
      setWarn(null);
      lockingRef.current = false;
      sceneRef.current?.reset();
      setFlash(null);
      try {
        const s = practice
          ? await practiceShow(pKeyRef.current, n, seenRef.current)
          : await showQuestion(n, n === 1 ? await turnstileToken() : undefined);
        if (practice) seenRef.current = [...seenRef.current, s.question.id].slice(-400);
        offsetRef.current = s.serverNow - Date.now();
        setShow(s);
        setSlot(n);
        setSlots(s.slots);
        setLeft(Math.ceil((s.deadline - s.serverNow) / 1000));
        setPhase("guess");
      } catch (e) {
        setError(e instanceof PlayApiError ? e.message : "Something went wrong loading the question.");
        setPhase("error");
      }
    },
    [practice],
  );

  // ----- on arrival: pick up today's run where it stands -----
  const init = useCallback(async () => {
    setPhase("loading");
    if (practice) {
      pKeyRef.current = practiceKey();
      if (!pKeyRef.current) {
        setError("Test mode needs its key in the link.");
        setPhase("error");
        return;
      }
      seenRef.current = [];
      setPRounds([]);
      setSummary(null);
      setSlot(1);
      setSlots(0);
      setTotal(0);
      setBanked(0);
      setPhase("ready");
      return;
    }
    try {
      const st = await getState();
      offsetRef.current = st.serverNow - Date.now();
      setSlots(st.slots);
      setTotal(st.total);
      setBanked(st.total);
      if (st.finished) {
        setClockOffset(offsetRef.current);
        setSummary(st.finished);
        setPhase("summary");
      } else if (st.open) {
        setShow(st.open);
        setSlot(st.open.slot);
        setLeft(Math.max(0, Math.ceil((st.open.deadline - st.serverNow) / 1000)));
        setPhase("guess");
      } else {
        setSlot(st.nextSlot ?? 1);
        setPhase("ready");
      }
    } catch (e) {
      setError(e instanceof PlayApiError ? e.message : "Something went wrong loading today's game.");
      setPhase("error");
    }
  }, [practice]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load today's run on mount
    void init();
  }, [init]);

  // Test mode: stop and show what this session added up to.
  const stopPractice = useCallback(() => {
    setResult(null);
    setShow(null);
    setFlash(null);
    sceneRef.current?.reset();
    setPhase("summary");
  }, []);

  const seeDay = useCallback(async () => {
    setPhase("loading");
    setResult(null);
    setShow(null);
    sceneRef.current?.reset();
    try {
      const sum = await finishDay();
      setClockOffset(offsetRef.current);
      setSummary(sum);
      setBanked(sum.total);
      setPhase("summary");
    } catch (e) {
      setError(e instanceof PlayApiError ? e.message : "Something went wrong adding up your day.");
      setPhase("error");
    }
  }, []);

  useEffect(() => {
    if (phase === "guess" && wide) inputRef.current?.focus({ preventScroll: true });
  }, [phase, wide]);

  // ----- lock in -----
  const lock = useCallback(
    async (timedOut: boolean) => {
      if (!show || !q || lockingRef.current) return;
      const value = parseGuess(typed, q);
      if (value === null && !timedOut) {
        setWarn(typed ? "THAT ISN'T A NUMBER YET" : "TYPE A NUMBER FIRST");
        return;
      }
      lockingRef.current = true;
      if (!timedOut) sound().lock();
      setWarn(null);
      setPhase("locked");
      const scene = sceneRef.current;
      scene?.lock(); // the reveal starts now; the answer lands inside it
      try {
        const r = practice
          ? await practiceGuess(pKeyRef.current, { slot: show.slot, questionId: q.id, value, total: banked })
          : await lockGuess({ slot: show.slot, value });
        if (practice)
          setPRounds((rs) => [
            ...rs,
            {
              slot: show.slot,
              question: q,
              value: r.value,
              answer: r.answer,
              busted: r.busted,
              points: r.points,
              offBy: r.offBy,
            },
          ]);
        setResult(r);
        if (scene) {
          scene.onSettled = () => {
            setPhase("result");
            if (r.busted) sound().bust();
            else sound().safe();
            setBanked(r.total);
            // +N pops up above the character, then flies to the score in the corner.
            const sr = scoreRef.current?.getBoundingClientRect();
            const dx = sr ? sr.left + sr.width / 2 - window.innerWidth / 2 : 0;
            const dy = sr ? sr.top + sr.height / 2 - window.innerHeight * FLASH_Y : 0;
            setFlash({ pts: r.points, busted: r.busted, dx, dy, key: Date.now() });
            window.setTimeout(() => sound().pop(), 120);
          };
          scene.reveal({
            guess: r.value,
            answer: r.answer,
            ghosts: r.ghosts,
            span: r.span,
            answerLabel: formatValue(r.answer, q),
          });
        } else {
          setPhase("result");
          setBanked(r.total);
        }
      } catch (e) {
        setError(e instanceof PlayApiError ? e.message : "Something went wrong locking your guess.");
        setPhase("error");
      }
    },
    [show, q, typed, practice, banked],
  );

  const flashLanded = useCallback(() => {
    setFlash(null);
    setBump(true);
  }, []);

  // Tick the HUD score up to the banked total once the flash lands.
  useEffect(() => {
    if (total === banked || flash) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || banked < total) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- snap the score when motion is off or on reset
      setTotal(banked);
      return;
    }
    const from = total,
      t0 = performance.now(),
      dur = 550;
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const next = Math.round(from + (banked - from) * k);
      setTotal((prev) => {
        if (next !== prev) sound().tick();
        return next;
      });
      if (k < 1) raf = requestAnimationFrame(tick);
      else setBump(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs when a new total is banked or the flash lands
  }, [banked, flash]);

  // ----- server-synced countdown -----
  useEffect(() => {
    if (phase !== "guess" || !show) return;
    const tick = () => {
      const ms = show.deadline - (Date.now() + offsetRef.current);
      const s = Math.max(0, Math.ceil(ms / 1000));
      setLeft(s);
      if (ms <= 0) void lock(true);
    };
    tick();
    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, [phase, show, lock]);

  // ----- input -----
  const allowNeg = q ? isLinear(q) && !isYear(q) : false;
  const allowDot = q ? !isYear(q) : true;
  const yearQ = q ? isYear(q) : false;

  const clean = (s: string) => {
    let v = s.replace(/,/g, "").replace(allowNeg ? /[^0-9.\-kmKM]/g : /[^0-9.kmKM]/g, "");
    if (!allowDot) v = v.replace(/\./g, "");
    return v.slice(0, 12);
  };

  const press = (k: string) => {
    if (phase !== "guess") return;
    sound().key();
    setWarn(null);
    setTyped((t) => {
      if (k === "del") return t.slice(0, -1);
      if (k === "C") return "";
      if (k === "-") return t.startsWith("-") ? t.slice(1) : "-" + t;
      if (k === ".") return t.includes(".") ? t : (t || "0") + ".";
      if (t.replace(/[-.]/g, "").length >= 10) return t;
      return t === "0" ? k : t + k;
    });
  };

  const tenthKey = allowNeg
    ? { k: "-", text: "−", label: "Negative" }
    : allowDot
      ? { k: ".", text: ".", label: "Decimal point" }
      : { k: "C", text: "C", label: "Clear" };
  const keys = [
    ...["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((k) => ({ k, text: k, label: k })),
    tenthKey,
    { k: "0", text: "0", label: "0" },
    { k: "del", text: "←", label: "Delete" },
  ];

  const unitLabel = q && !isYear(q) && q.unit ? q.unit.toUpperCase() : "";
  const canLock = phase === "guess" && typed.replace(/[-.]/g, "") !== "";

  // ----- result copy -----
  let outcome = "";
  if (result && q) {
    const you = result.value === null ? null : formatValue(result.value, q);
    if (result.late) outcome = "TOO LATE: THE CLOCK RAN OUT FIRST. NO POINTS.";
    else if (result.value === null) outcome = "TIME RAN OUT. NO GUESS, NO POINTS.";
    else if (result.busted) outcome = `YOU: ${you}. YOU FELL! OVER THE EDGE BEATS NOBODY.`;
    else
      outcome = `YOU: ${you}. STILL STANDING! YOU BEAT ${percent(result.beat, result.crowdSize)}% OF TODAY'S CROWD.`;
  }
  const last = !practice && slot >= slots;

  return (
    <div className={styles.root}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label="Your character on a lakeshore. After you lock in, the ground crumbles from the right up to the answer."
      />

      <div className={styles.hud}>
        <div className={styles.logo}>
          <Wordmark className={styles.mark} />
          <button
            type="button"
            className={styles.soundBtn}
            aria-pressed={soundOn}
            onClick={() => {
              const v = !soundOn;
              sound().setOn(v);
              setSoundOn(v);
              if (v) {
                sound().pop();
                sound().music();
              }
            }}
          >
            {soundOn ? "SOUND ON" : "SOUND OFF"}
          </button>
        </div>
        <div className={styles.status}>
          <span ref={scoreRef} className={`${styles.score} ${bump ? styles.bump : ""}`} data-testid="score">
            SCORE {total}
          </span>
          <br />
          {phase === "summary" ? "DONE" : practice ? `Q ${slot}` : `Q ${slot}/${slots}`}
          <br />
          <span className={phase === "guess" && left <= 5 ? styles.low : styles.time}>
            TIME {phase === "guess" ? left : phase === "loading" || phase === "ready" ? 20 : 0}
          </span>
        </div>
      </div>

      {phase === "error" ? (
        <div className={`${styles.box} ${styles.ready}`} role="alert">
          <div className={styles.outcome}>{error?.toUpperCase()}</div>
          <button type="button" className={styles.next} onClick={() => void init()}>
            TRY AGAIN
          </button>
        </div>
      ) : phase === "result" && result && q ? (
        <div className={`${styles.box} ${styles.result}`} data-testid="result">
          <div className={styles.colA}>
            <div className={styles.kicker}>THE EDGE WAS AT</div>
            <div className={styles.answer}>
              {formatValue(result.answer, q)}
              {unitLabel ? ` ${unitLabel}` : ""}
            </div>
            <div className={`${styles.outcome} ${result.busted ? styles.bust : ""}`}>{outcome}</div>
            <button
              type="button"
              className={styles.next}
              onClick={() => void (last ? seeDay() : load(slot + 1))}
              autoFocus
            >
              {last ? "SEE YOUR DAY" : "NEXT QUESTION"}
            </button>
            {practice ? (
              <button type="button" className={styles.stop} onClick={stopPractice}>
                STOP
              </button>
            ) : null}
          </div>
          <div className={styles.colB}>
            <CrowdHill hill={result.hill} busted={result.busted} pixelFont={pixelFont} />
          </div>
        </div>
      ) : phase === "summary" && practice ? (
        <PracticeSummary rounds={pRounds} onAgain={() => void init()} />
      ) : phase === "summary" && summary ? (
        <DaySummary summary={summary} offset={clockOffset} />
      ) : phase === "ready" ? (
        <div className={`${styles.box} ${styles.ready}`} data-testid="ready">
          <div className={styles.kicker}>
            {practice ? "TEST MODE · NOT SAVED" : slot > 1 ? "WELCOME BACK" : "TODAY'S GAME"}
          </div>
          <div className={styles.readyTitle}>
            {practice ? "ENDLESS" : slot > 1 ? `QUESTION ${slot} OF ${slots}` : `${slots} QUESTIONS`}
          </div>
          <ul className={styles.rules}>
            <li>EVERY ANSWER IS A NUMBER.</li>
            <li>GUESS AS CLOSE AS YOU CAN WITHOUT GOING OVER.</li>
            <li>20 SECONDS PER QUESTION.</li>
            {practice ? <li>PRESS STOP AFTER ANY QUESTION TO SEE YOUR SUMMARY.</li> : null}
          </ul>
          <button type="button" className={styles.next} onClick={() => void load(slot)} autoFocus>
            {slot > 1 ? "KEEP GOING" : "START"}
          </button>
          {practice ? null : (
            <div className={styles.legal}>
              <a href="/privacy">PRIVACY</a> · <a href="/terms">TERMS</a>
            </div>
          )}
        </div>
      ) : q && phase !== "loading" ? (
        <div className={`${styles.box} ${styles.question}`} data-testid="question">
          {q.text}
        </div>
      ) : null}

      {flash ? (
        <div
          key={flash.key}
          className={`${styles.flash} ${flash.busted ? styles.flashBust : ""}`}
          style={{ "--dx": `${flash.dx}px`, "--dy": `${flash.dy}px` } as React.CSSProperties}
          onAnimationEnd={flashLanded}
          aria-hidden="true"
        >
          +{flash.pts}
        </div>
      ) : null}

      <div className={styles.srOnly} aria-live="polite">
        {phase === "result" && result
          ? `The answer was ${formatValue(result.answer, q ?? undefined)}. ${outcome} Plus ${result.points} points, total ${banked}.`
          : ""}
      </div>

      {wide ? (
        <form
          className={`${styles.bar} ${phase === "guess" ? "" : styles.away}`}
          onSubmit={(e) => {
            e.preventDefault();
            void lock(false);
          }}
        >
          <label htmlFor="guess">YOUR GUESS</label>
          <div className={styles.row}>
            <div className={styles.field}>
              <input
                id="guess"
                ref={inputRef}
                value={pretty(typed, yearQ)}
                placeholder="0"
                onChange={(e) => {
                  sound().key();
                  setWarn(null);
                  setTyped(clean(e.target.value));
                }}
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                size={1}
                disabled={phase !== "guess"}
              />
              {unitLabel ? <span className={styles.unit}>{unitLabel}</span> : null}
            </div>
            <button type="submit" className={styles.lock} disabled={!canLock}>
              STOP HERE
            </button>
          </div>
          <div className={`${styles.hint} ${warn ? styles.warn : ""}`}>
            {warn ?? (
              <>
                TYPE A NUMBER · <b>ENTER</b> TO LOCK IT IN
              </>
            )}
          </div>
        </form>
      ) : (
        <div className={`${styles.pad} ${phase === "guess" ? "" : styles.away}`}>
          <div className={styles.readout}>
            <output aria-label="Your guess">{pretty(typed, yearQ) || "0"}</output>
            {unitLabel ? <span className={styles.unit}>{unitLabel}</span> : null}
          </div>
          <div className={styles.keys}>
            {keys.map((key) => (
              <button
                key={key.k}
                type="button"
                className={styles.key}
                aria-label={key.label}
                onClick={() => press(key.k)}
              >
                {key.text}
              </button>
            ))}
          </div>
          <button type="button" className={styles.lock} disabled={!canLock} onClick={() => void lock(false)}>
            {warn ?? "STOP HERE"}
          </button>
        </div>
      )}
    </div>
  );
}
