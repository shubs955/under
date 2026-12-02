import type { Page } from "@playwright/test";

/**
 * A full day on the play screen, with the run API mocked so the test runs
 * without a database. The real endpoints are covered by lib/run tests.
 */

export const qs = [
  {
    id: "GEO-0025",
    text: "How tall is Mount Kilimanjaro, in meters above sea level?",
    short: "Mount Kilimanjaro",
    unit: "meters",
    answer: 5895,
  },
  {
    id: "ANI-0036",
    text: "How wide is a wandering albatross's wingspan, in meters?",
    short: "Albatross",
    unit: "meters",
    answer: 3.7,
  },
  {
    id: "SPC-0021",
    text: "How many satellites make up the GPS constellation?",
    short: "GPS",
    unit: "satellites",
    answer: 24,
  },
  {
    id: "POP-0109",
    text: "How many films are in the Disney animated canon?",
    short: "Disney",
    unit: "films",
    answer: 63,
  },
  {
    id: "FTV-0346",
    text: "In what year did The Simpsons first appear?",
    short: "Simpsons",
    unit: "year",
    answer: 1987,
  },
].map((q) => ({ ...q, topic: "General", scale: "log" as const, difficulty: 2 }));

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- drop the answer before the browser sees it
const pub = ({ answer: _a, ...q }: (typeof qs)[number]) => q;

export async function mockApi(page: Page, opts: { pointsFor: (slot: number, v: number | null) => number }) {
  let total = 0;
  const rounds: unknown[] = [];
  const sent: unknown[] = [];
  await page.route("**/api/v1/run/state", (route) =>
    route.fulfill({
      json: {
        day: 1,
        slots: 5,
        total: 0,
        rounds: [],
        open: null,
        nextSlot: 1,
        finished: null,
        serverNow: Date.now(),
      },
    }),
  );
  await page.route("**/api/v1/run/show", async (route) => {
    const now = Date.now();
    const { slot } = route.request().postDataJSON() as { slot: number };
    await route.fulfill({
      json: { day: 1, slot, slots: 5, question: pub(qs[slot - 1]!), deadline: now + 20_000, serverNow: now },
    });
  });
  await page.route("**/api/v1/run/guess", async (route) => {
    const body = route.request().postDataJSON() as { slot: number; value: number | null };
    sent.push(body);
    const q = qs[body.slot - 1]!;
    const busted = body.value === null || body.value > q.answer;
    const points = busted ? 0 : opts.pointsFor(body.slot, body.value);
    total += points;
    rounds.push({
      slot: body.slot,
      question: pub(q),
      value: body.value,
      answer: q.answer,
      busted,
      points,
      offBy: "x",
    });
    await route.fulfill({
      json: {
        slot: body.slot,
        answer: q.answer,
        value: body.value,
        busted,
        beat: Math.round(points * 228.59),
        crowdSize: 22_859,
        safeCount: 17_126,
        rank: busted ? null : 4_000,
        offBy: busted ? "36% over" : "15% under",
        points,
        pointsExact: points,
        total,
        late: false,
        hill: {
          density: Array.from({ length: 96 }, (_, i) => Math.exp(-(((i - 60) / 18) ** 2))),
          answerAt: 0.7,
          youAt: busted ? 0.8 : 0.6,
          wentOver: 25,
        },
        ghosts: Array.from({ length: 140 }, (_, i) => q.answer * (0.4 + i / 200)),
        span: q.answer * 0.25,
      },
    });
  });
  await page.route("**/api/v1/run/finish", (route) =>
    route.fulfill({
      json: {
        runId: "a013037c-7509-4a4c-b95e-1fdbe4ab7a25",
        day: 1,
        total,
        beatPct: 81,
        rank: 4321,
        rounds,
        nextDayAt: Date.now() + 3_600_000,
        streak: 2,
        bestStreak: 2,
        initials: null,
      },
    }),
  );
  let mine = "YOU";
  await page.route("**/api/v1/run/initials", async (route) => {
    const { initials } = route.request().postDataJSON() as { initials: string };
    if (initials === "ASS")
      return route.fulfill({
        status: 400,
        json: { error: "bad_request", message: "Those initials aren't allowed. Try another three." },
      });
    mine = initials;
    return route.fulfill({ json: { initials } });
  });
  await page.route("**/api/v1/leaderboard", (route) =>
    route.fulfill({
      json: {
        day: 1,
        top: Array.from({ length: 10 }, (_, i) => ({
          rank: i + 1,
          initials: "BOT",
          points: 480 - i,
          you: false,
        })),
        you: { rank: 4321, initials: mine, points: total, you: true },
      },
    }),
  );
  return { sent };
}

export async function enterGuess(page: Page, digits: string) {
  const field = page.locator("#guess");
  if (await field.isVisible()) {
    await field.fill(digits);
    await field.press("Enter");
  } else {
    for (const d of digits)
      await page.getByRole("button", { name: d === "." ? "Decimal point" : d, exact: true }).click();
    await page.getByRole("button", { name: "STOP HERE" }).click();
  }
}
