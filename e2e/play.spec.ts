import { expect, test, type Page } from "@playwright/test";

/**
 * The guess and reveal screen, with the play API mocked so the test runs
 * without a database. The real endpoints are covered by lib/play tests.
 */

const question = {
  id: "GEO-0025",
  text: "How tall is Mount Kilimanjaro, in meters above sea level?",
  short: "Mount Kilimanjaro",
  topic: "Geography",
  unit: "meters",
  scale: "log",
  difficulty: 2,
};

async function mockApi(page: Page, opts: { answer: number }) {
  let guessed: unknown = null;
  await page.route("**/api/v1/play/show", async (route) => {
    const now = Date.now();
    const { slot } = route.request().postDataJSON() as { slot: number };
    await route.fulfill({
      json: {
        day: 1,
        slot,
        slots: 5,
        question,
        token: "test-ticket-0123456789",
        deadline: now + 20_000,
        serverNow: now,
      },
    });
  });
  await page.route("**/api/v1/play/guess", async (route) => {
    const body = route.request().postDataJSON() as { value: number | null };
    guessed = body;
    const v = body.value;
    const busted = v === null || v > opts.answer;
    await route.fulfill({
      json: {
        answer: opts.answer,
        value: v,
        busted,
        beat: busted ? 0 : 17_000,
        crowdSize: 22_859,
        safeCount: 17_126,
        rank: busted ? null : 4_000,
        offBy: busted ? "36% over" : "15% under",
        points: busted ? 0 : 74,
        pointsExact: busted ? 0 : 74.37,
        hill: {
          density: Array.from({ length: 96 }, (_, i) => Math.exp(-(((i - 60) / 18) ** 2))),
          answerAt: 0.7,
          youAt: busted ? 0.8 : 0.6,
          wentOver: 25,
        },
        ghosts: Array.from({ length: 140 }, (_, i) => 1500 + i * 40),
        span: opts.answer * 0.25,
      },
    });
  });
  return () => guessed;
}

async function enterGuess(page: Page, digits: string) {
  const field = page.locator("#guess");
  if (await field.isVisible()) {
    await field.fill(digits);
    await field.press("Enter");
  } else {
    for (const d of digits) await page.getByRole("button", { name: d, exact: true }).click();
    await page.getByRole("button", { name: "STOP HERE" }).click();
  }
}

test("a safe guess plays the reveal and shows the result", async ({ page }) => {
  const sent = await mockApi(page, { answer: 5895 });
  await page.goto("/");
  await expect(page.getByTestId("question")).toContainText("Kilimanjaro");
  await expect(page.getByText(/TIME \d+/)).toBeVisible();

  await enterGuess(page, "5000");
  const result = page.getByTestId("result");
  await expect(result).toBeVisible({ timeout: 15_000 });
  await expect(result).toContainText("5,895 METERS");
  await expect(result).toContainText("STILL STANDING");
  await expect(result).toContainText("YOU BEAT 74% OF TODAY'S CROWD");
  expect(sent()).toMatchObject({ value: 5000, token: "test-ticket-0123456789" });
  await expect(page.getByTestId("score")).toHaveText("SCORE 74", { timeout: 5_000 });

  await page.getByRole("button", { name: "NEXT QUESTION" }).click();
  await expect(page.getByText("Q 2/5")).toBeVisible();
});

test("a guess over the answer falls", async ({ page }) => {
  await mockApi(page, { answer: 5895 });
  await page.goto("/");
  await expect(page.getByTestId("question")).toBeVisible();
  await enterGuess(page, "8000");
  const result = page.getByTestId("result");
  await expect(result).toBeVisible({ timeout: 15_000 });
  await expect(result).toContainText("YOU FELL");
  await expect(result).toContainText("OVER THE EDGE BEATS NOBODY.");
  await expect(page.getByTestId("score")).toHaveText("SCORE 0");
});

test("the answer is not on the page before the guess locks", async ({ page }) => {
  await mockApi(page, { answer: 5895 });
  await page.goto("/");
  await expect(page.getByTestId("question")).toBeVisible();
  expect(await page.content()).not.toContain("5,895");
  expect(await page.content()).not.toContain("5895");
});

test("the game fits the screen with no scrolling", async ({ page }) => {
  await mockApi(page, { answer: 5895 });
  await page.goto("/");
  await expect(page.getByTestId("question")).toBeVisible();
  const overflow = await page.evaluate(() => ({
    x: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    y: document.documentElement.scrollHeight - document.documentElement.clientHeight,
  }));
  expect(overflow.x).toBeLessThanOrEqual(0);
  expect(overflow.y).toBeLessThanOrEqual(0);
});
