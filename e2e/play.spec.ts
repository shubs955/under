import { expect, test } from "@playwright/test";
import { enterGuess, mockApi } from "./helpers";

test("a full day: start, five reveals, a running score and the summary", async ({ page }) => {
  test.setTimeout(120_000); // five full reveals
  const api = await mockApi(page, { pointsFor: () => 74 });
  await page.goto("/");
  await expect(page.getByTestId("ready")).toContainText("5 QUESTIONS");
  await page.getByRole("button", { name: "START" }).click();
  await expect(page.getByTestId("question")).toContainText("Kilimanjaro");

  await enterGuess(page, "5000");
  const result = page.getByTestId("result");
  await expect(result).toBeVisible({ timeout: 15_000 });
  await expect(result).toContainText("5,895 METERS");
  await expect(result).toContainText("STILL STANDING");
  await expect(result).toContainText("YOU BEAT 74% OF TODAY'S CROWD");
  await expect(page.getByTestId("score")).toHaveText("SCORE 74", { timeout: 5_000 });
  expect(api.sent[0]).toEqual({ slot: 1, value: 5000 });

  const rest = ["3.4", "20", "70", "1985"];
  for (const [i, g] of rest.entries()) {
    await page.getByRole("button", { name: "NEXT QUESTION" }).click();
    await expect(page.getByText(`Q ${i + 2}/5`)).toBeVisible();
    await enterGuess(page, g);
    await expect(page.getByTestId("result")).toBeVisible({ timeout: 15_000 });
  }
  await expect(page.getByTestId("result")).toContainText("STILL STANDING");
  await page.getByRole("button", { name: "SEE YOUR DAY" }).click();
  const summary = page.getByTestId("summary");
  await expect(summary).toContainText("296 / 500"); // four safe at 74, one bust (70 > 63)
  await expect(summary).toContainText("YOU BEAT 81% OF TODAY'S CROWD");
  await expect(summary).toContainText("NEXT GAME IN");
  await expect(summary).toContainText("STREAK 2");
  await expect(page.getByTestId("board")).toContainText("4,321.");

  await page.locator("#initials").fill("ass");
  await page.getByRole("button", { name: "SAVE" }).click();
  await expect(summary).toContainText("THOSE INITIALS AREN'T ALLOWED");
  await page.locator("#initials").fill("ska");
  await page.getByRole("button", { name: "SAVE" }).click();
  await expect(page.locator("#initials")).toHaveCount(0);
  await expect(page.getByTestId("board")).toContainText("SKA");
});

test("a share link without a known result still invites people to play", async ({ page }) => {
  await page.goto("/r/00000000-0000-0000-0000-000000000000");
  await expect(page.getByRole("link", { name: "PLAY TODAY'S UNDER" })).toBeVisible();
});

test("a guess over the answer falls and scores nothing", async ({ page }) => {
  await mockApi(page, { pointsFor: () => 74 });
  await page.goto("/");
  await page.getByRole("button", { name: "START" }).click();
  await expect(page.getByTestId("question")).toBeVisible();
  await enterGuess(page, "8000");
  const result = page.getByTestId("result");
  await expect(result).toBeVisible({ timeout: 15_000 });
  await expect(result).toContainText("YOU FELL");
  await expect(result).toContainText("OVER THE EDGE BEATS NOBODY.");
  await expect(page.getByTestId("score")).toHaveText("SCORE 0");
});

test("the answer is not on the page before the guess locks", async ({ page }) => {
  await mockApi(page, { pointsFor: () => 74 });
  await page.goto("/");
  await page.getByRole("button", { name: "START" }).click();
  await expect(page.getByTestId("question")).toBeVisible();
  expect(await page.content()).not.toContain("5,895");
  expect(await page.content()).not.toContain("5895");
});

test("the game fits the screen with no scrolling", async ({ page }) => {
  await mockApi(page, { pointsFor: () => 74 });
  await page.goto("/");
  await page.getByRole("button", { name: "START" }).click();
  await expect(page.getByTestId("question")).toBeVisible();
  const overflow = await page.evaluate(() => ({
    x: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    y: document.documentElement.scrollHeight - document.documentElement.clientHeight,
  }));
  expect(overflow.x).toBeLessThanOrEqual(0);
  expect(overflow.y).toBeLessThanOrEqual(0);
});
