import { beforeEach, describe, expect, it, vi } from "vitest";
import type { GuessRow, RunRow, RunStore, StoredQuestion } from "./service";

vi.mock("server-only", () => ({}));
const { BlockedInitials, finish, guess, leaderboard, prepareDay, publicResult, setInitials, show, state } =
  await import("./service");
const { GRACE_MS, GuessResponse, StateResponse, Summary } = await import("@/game/contract");

const T0 = Date.parse("2026-12-01T15:00:00Z"); // day 1
const day1: StoredQuestion[] = [
  {
    id: "GEO-0025",
    topic: "Geography",
    difficulty: 2,
    text: "How tall is Kilimanjaro?",
    short: "Kilimanjaro",
    unit: "meters",
    answer: 5895,
    scale: "log",
    spread: null,
  },
  {
    id: "ANI-0036",
    topic: "Animals",
    difficulty: 2,
    text: "Albatross wingspan?",
    short: "Albatross",
    unit: "meters",
    answer: 3.7,
    scale: "log",
    spread: null,
  },
  {
    id: "SPC-0021",
    topic: "Space",
    difficulty: 2,
    text: "GPS satellites?",
    short: "GPS",
    unit: "satellites",
    answer: 24,
    scale: "log",
    spread: null,
  },
  {
    id: "POP-0109",
    topic: "Pop",
    difficulty: 2,
    text: "Disney films?",
    short: "Disney",
    unit: "films",
    answer: 63,
    scale: "log",
    spread: null,
  },
  {
    id: "FTV-0346",
    topic: "TV",
    difficulty: 2,
    text: "Simpsons shorts year?",
    short: "Simpsons",
    unit: "year",
    answer: 1987,
    scale: "linear",
    spread: 3,
  },
];

/** An in-memory store with the same rules the database enforces. */
function memoryStore() {
  type P = { initials: string | null; streak: number; bestStreak: number; lastPlayedDay: number | null };
  const players = new Map<string, P>();
  const runs = new Map<string, RunRow & { player: string; day: number }>();
  const guesses = new Map<string, GuessRow & { run: string }>();
  const bots = new Map<number, { initials: string; points: number; pointsExact: number }[]>();
  const prepared = new Set<number>();
  let n = 0;
  const s: RunStore = {
    questionFor: async (day, slot) => (day === 1 ? (day1[slot - 1] ?? null) : null),
    questionsFor: async (day) => (day === 1 ? day1 : []),
    ensurePlayer: async (id) => {
      if (!players.has(id))
        players.set(id, { initials: null, streak: 0, bestStreak: 0, lastPlayedDay: null });
    },
    run: async (player, day, create) => {
      let r = [...runs.values()].find((x) => x.player === player && x.day === day);
      if (!r && create) {
        r = { id: `run${++n}`, player, day, finished: false, points: null, pointsExact: null };
        runs.set(r.id, r);
      }
      return r ? { ...r } : null;
    },
    guesses: async (runId) =>
      [...guesses.values()]
        .filter((g) => g.run === runId)
        .map((g) => ({ ...g }))
        .sort((a, b) => a.slot - b.slot),
    showGuess: async (runId, slot, questionId, shownAt, deadline) => {
      const ex = [...guesses.values()].find((g) => g.run === runId && g.slot === slot);
      if (ex) return { ...ex };
      const prev = [...guesses.values()].find((g) => g.run === runId && g.slot === slot - 1);
      if (slot > 1 && !prev?.locked) throw new Error("order");
      const g = {
        id: `g${++n}`,
        run: runId,
        slot,
        questionId,
        shownAt,
        deadline,
        locked: false,
        value: null,
        busted: null,
        beat: null,
        crowdSize: null,
        points: null,
        pointsExact: null,
      };
      guesses.set(g.id, g);
      return { ...g };
    },
    lockGuess: async (id, l) => {
      const g = guesses.get(id)!;
      if (g.locked) return false;
      Object.assign(g, {
        locked: true,
        value: l.value,
        busted: l.busted,
        beat: l.beat,
        crowdSize: l.crowdSize,
        points: l.points,
        pointsExact: l.pointsExact,
      });
      return true;
    },
    realCrowd: async (questionId, runId, value, answer) => {
      const others = [...guesses.values()].filter(
        (g) => g.questionId === questionId && g.locked && g.run !== runId,
      );
      return {
        size: others.length,
        busts: others.filter((g) => g.value === null || g.value > answer).length,
        below:
          value === null
            ? 0
            : others.filter((g) => g.value !== null && g.value <= answer && g.value < value).length,
      };
    },
    dayPrepared: async (day) => prepared.has(day),
    blockedInitials: async () => new Set(),
    saveDay: async (day, _seeds, b) => {
      bots.set(day, b);
      prepared.add(day);
    },
    standing: async (day, runId, exact) => {
      const bs = (bots.get(day) ?? []).map((b) => b.pointsExact);
      const real = [...runs.values()].filter((r) => r.day === day && r.finished && r.id !== runId);
      return {
        above: bs.filter((x) => x > exact).length + real.filter((r) => (r.pointsExact ?? 0) > exact).length,
        field: bs.length + real.length + 1,
      };
    },
    finishRun: async (runId, f) => {
      const r = runs.get(runId)!;
      Object.assign(r, { finished: true, points: f.points, pointsExact: f.pointsExact, rank: f.rank });
    },
    player: async (id) => (players.has(id) ? { ...players.get(id)! } : null),
    updatePlayer: async (id, p) => {
      if (p.initials && ["ASS", "FUK"].includes(p.initials)) throw new BlockedInitials("blocked");
      Object.assign(players.get(id)!, p);
    },
    topBots: async (day, k) =>
      [...(bots.get(day) ?? [])]
        .sort((a, b) => b.pointsExact - a.pointsExact)
        .slice(0, k)
        .map((b) => ({ initials: b.initials, points: b.points, exact: b.pointsExact })),
    topPlayers: async (day, k) =>
      [...runs.values()]
        .filter((r) => r.day === day && r.finished)
        .sort((a, b) => (b.pointsExact ?? 0) - (a.pointsExact ?? 0))
        .slice(0, k)
        .map((r) => ({
          initials: players.get(r.player)?.initials ?? null,
          points: r.points ?? 0,
          exact: r.pointsExact ?? 0,
          runId: r.id,
        })),
    runById: async (id) => {
      const r = runs.get(id);
      return r ? { ...r, playerId: r.player } : null;
    },
  };
  return { store: s, guesses, prepared, players };
}

let m: ReturnType<typeof memoryStore>;
beforeEach(() => {
  m = memoryStore();
});

async function playAll(player: string, values: (number | null)[], at = T0) {
  let t = at;
  for (let slot = 1; slot <= 5; slot++) {
    await show(m.store, player, slot, t);
    await guess(m.store, player, slot, values[slot - 1]!, t + 5000);
    t += 30_000;
  }
  return t;
}

describe("run service", () => {
  it("starts with nothing and shows question 1 without its answer", async () => {
    const s0 = await state(m.store, "p1", T0);
    expect(StateResponse.parse(s0)).toMatchObject({ day: 1, nextSlot: 1, rounds: [], total: 0 });
    const q = await show(m.store, "p1", 1, T0);
    expect(q.deadline - T0).toBe(20_000);
    expect(JSON.stringify(q)).not.toContain("5895");
  });

  it("shows questions in order only", async () => {
    await expect(show(m.store, "p1", 2, T0)).rejects.toMatchObject({ code: "conflict" });
    await show(m.store, "p1", 1, T0);
    await expect(show(m.store, "p1", 2, T0)).rejects.toMatchObject({ code: "conflict" });
  });

  it("keeps the same deadline when a question is reloaded", async () => {
    const a = await show(m.store, "p1", 1, T0);
    const b = await show(m.store, "p1", 1, T0 + 8000);
    expect(b.deadline).toBe(a.deadline);
    const s = await state(m.store, "p1", T0 + 9000);
    expect(s.open?.slot).toBe(1);
    expect(s.nextSlot).toBeNull();
  });

  it("scores a guess once; a retry gets the same result", async () => {
    await show(m.store, "p1", 1, T0);
    const r1 = await guess(m.store, "p1", 1, 5000, T0 + 3000);
    expect(GuessResponse.parse(r1)).toMatchObject({
      answer: 5895,
      busted: false,
      total: r1.points,
      late: false,
    });
    const r2 = await guess(m.store, "p1", 1, 9999, T0 + 4000);
    expect(r2.value).toBe(5000);
    expect(r2.points).toBe(r1.points);
  });

  it("counts a late guess as no guess, and a question left open as a timeout", async () => {
    const q = await show(m.store, "p1", 1, T0);
    const late = await guess(m.store, "p1", 1, 5000, q.deadline + GRACE_MS + 1);
    expect(late).toMatchObject({ late: true, value: null, busted: true, points: 0 });
    await show(m.store, "p1", 2, T0 + 30_000);
    const s = await state(m.store, "p1", T0 + 30_000 + 60_000);
    expect(s.rounds).toHaveLength(2);
    expect(s.rounds[1]).toMatchObject({ value: null, points: 0 });
    expect(s.nextSlot).toBe(3);
  });

  it("adds real players to the crowd", async () => {
    await show(m.store, "a", 1, T0);
    const first = await guess(m.store, "a", 1, 5800, T0 + 1000);
    await show(m.store, "b", 1, T0);
    const second = await guess(m.store, "b", 1, 5000, T0 + 1000);
    expect(second.crowdSize).toBe(first.crowdSize + 1);
    // b went lower than a, so a is not among the guesses b beat
    await show(m.store, "c", 1, T0);
    const third = await guess(m.store, "c", 1, 5850, T0 + 1000);
    expect(third.beat).toBeGreaterThan(second.beat);
  });

  it("finishes the day once, with a total, a standing and the bots prepared", async () => {
    await playAll("p1", [5000, 3.4, 20, 70, 1985]);
    const s = await finish(m.store, "p1", T0 + 200_000);
    expect(Summary.parse(s)).toBeTruthy();
    expect(s.rounds).toHaveLength(5);
    expect(s.total).toBe(s.rounds.reduce((a, r) => a + r.points, 0));
    expect(s.rounds[3]).toMatchObject({ busted: true, points: 0 }); // 70 > 63
    expect(m.prepared.has(1)).toBe(true);
    expect(s.beatPct).toBeGreaterThanOrEqual(0);
    const again = await finish(m.store, "p1", T0 + 300_000);
    expect(again.total).toBe(s.total);
    await expect(show(m.store, "p1", 1, T0 + 300_000)).rejects.toMatchObject({ code: "conflict" });
    const st = await state(m.store, "p1", T0 + 300_000);
    expect(st.finished?.total).toBe(s.total);
  });

  it("won't finish early, and prepares a day only once", async () => {
    await show(m.store, "p1", 1, T0);
    await guess(m.store, "p1", 1, 5000, T0 + 1000);
    await expect(finish(m.store, "p1", T0 + 2000)).rejects.toMatchObject({ code: "conflict" });
    expect(await prepareDay(m.store, 1)).toBe(true);
    expect(await prepareDay(m.store, 1)).toBe(false);
  });

  it("ranks a near-perfect day above almost all of the field", async () => {
    await playAll("ace", [5890, 3.69, 24, 63, 1987]);
    const s = await finish(m.store, "ace", T0 + 200_000);
    expect(s.total).toBeGreaterThan(450);
    expect(s.beatPct).toBeGreaterThan(95);
  });

  it("counts a streak of days finished in a row", async () => {
    await playAll("p1", [5000, 3.4, 20, 60, 1985]);
    const s1 = await finish(m.store, "p1", T0 + 200_000);
    expect(s1).toMatchObject({ streak: 1, bestStreak: 1 });
    expect((await finish(m.store, "p1", T0 + 300_000)).streak).toBe(1); // finishing twice doesn't count twice
    // a player who finished yesterday keeps the streak going
    await m.store.ensurePlayer("p2");
    await m.store.updatePlayer("p2", { lastPlayedDay: 0, streak: 4, bestStreak: 6 });
    await playAll("p2", [5000, 3.4, 20, 60, 1985]);
    expect(await finish(m.store, "p2", T0 + 200_000)).toMatchObject({ streak: 5, bestStreak: 6 });
  });

  it("saves initials, refusing blocked ones", async () => {
    await expect(setInitials(m.store, "nobody", "ABC")).rejects.toMatchObject({ code: "conflict" });
    await playAll("p1", [5000, 3.4, 20, 60, 1985]);
    await finish(m.store, "p1", T0 + 200_000);
    await expect(setInitials(m.store, "p1", "ASS")).rejects.toMatchObject({ code: "bad_request" });
    await setInitials(m.store, "p1", "SKA");
    expect((await state(m.store, "p1", T0 + 300_000)).finished?.initials).toBe("SKA");
  });

  it("builds a leaderboard of bots and players with your own row", async () => {
    await playAll("ace", [5890, 3.69, 24, 63, 1987]);
    await finish(m.store, "ace", T0 + 200_000);
    await setInitials(m.store, "ace", "ACE");
    await playAll("meh", [100, 0.5, 2, 5, 1900]);
    await finish(m.store, "meh", T0 + 250_000);
    const b = await leaderboard(m.store, "meh", T0 + 260_000);
    expect(b.top).toHaveLength(10);
    expect(b.top[0]!.rank).toBe(1);
    expect(b.top.every((r, i) => i === 0 || r.points <= b.top[i - 1]!.points)).toBe(true);
    expect(b.you).toMatchObject({ you: true, initials: "YOU" });
    const ace = await leaderboard(m.store, "ace", T0 + 260_000);
    expect(ace.top.find((r) => r.you) ?? ace.you).toMatchObject({ initials: "ACE", you: true });
  });

  it("shares a result without answers or guesses", async () => {
    await playAll("p1", [5000, 3.4, 20, 70, 1985]);
    const s = await finish(m.store, "p1", T0 + 200_000);
    expect(await publicResult(m.store, "not-a-uuid")).toBeNull();
    const store = { ...m.store, runById: () => m.store.runById(s.runId) };
    const pub = await publicResult(store, "00000000-0000-0000-0000-000000000000");
    expect(pub).toMatchObject({ total: s.total, day: 1 });
    expect(pub!.rounds).toHaveLength(5);
    expect(JSON.stringify(pub)).not.toMatch(/5895|5000|1987|1985/);
  });
});
