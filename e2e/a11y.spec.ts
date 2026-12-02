import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { enterGuess, mockApi } from "./helpers";

/** WCAG 2.2 AA checks (axe) on each screen of a day, with the play API mocked. */

async function axe(page: Page, label: string) {
  const r = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .exclude("canvas")
    .analyze();
  const found = r.violations.map((v) => `${label}: ${v.id} (${v.nodes.length}) ${v.help}`);
  expect(found, found.join("\n")).toEqual([]);
}

test("every screen of a day passes the accessibility checks", async ({ page }) => {
  test.setTimeout(120_000);
  await mockApi(page, { pointsFor: () => 50 });
  await page.goto("/");
  await expect(page.getByTestId("ready")).toBeVisible();
  await axe(page, "start");
  await page.getByRole("button", { name: "START" }).click();
  await expect(page.getByTestId("question")).toBeVisible();
  await axe(page, "question");
  for (let i = 0; i < 5; i++) {
    if (i > 0) {
      await page.getByRole("button", { name: "NEXT QUESTION" }).click();
      await expect(page.getByTestId("question")).toBeVisible();
    }
    await enterGuess(page, "1");
    await expect(page.getByTestId("result")).toBeVisible({ timeout: 15_000 });
    if (i === 0) await axe(page, "result");
  }
  await page.getByRole("button", { name: "SEE YOUR DAY" }).click();
  await expect(page.getByTestId("summary")).toBeVisible();
  await axe(page, "summary");
});

test("a day can be played with the keyboard alone", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "phones use the on-screen keypad");
  test.setTimeout(120_000);
  await mockApi(page, { pointsFor: () => 50 });
  await page.goto("/");
  await expect(page.getByTestId("ready")).toBeVisible();
  await page.keyboard.press("Enter"); // START has focus
  await expect(page.getByTestId("question")).toBeVisible();
  for (let i = 0; i < 5; i++) {
    await page.keyboard.type("1");
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("result")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole("button", { name: /NEXT QUESTION|SEE YOUR DAY/ })).toBeFocused();
    await page.keyboard.press("Enter");
    if (i < 4) await expect(page.getByTestId("question")).toBeVisible();
  }
  await expect(page.getByTestId("summary")).toBeVisible();
});

for (const path of ["/privacy", "/terms"]) {
  test(`${path} passes the accessibility checks`, async ({ page }) => {
    await page.goto(path);
    await axe(page, path);
  });
}
