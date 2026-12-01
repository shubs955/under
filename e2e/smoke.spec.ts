import { expect, test } from "@playwright/test";

test("home page loads and fits the screen", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Under" })).toBeVisible();

  // No horizontal scrolling on any device.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("health endpoint answers", async ({ request }) => {
  const res = await request.get("/api/v1/health");
  // 503 is a valid answer when a configured database is down; this test only
  // checks that the endpoint itself works and reports the database state.
  expect([200, 503]).toContain(res.status());
  const body = await res.json();
  expect(typeof body.day).toBe("number");
  expect(["ok", "error", "not_configured"]).toContain(body.db.status);
  expect(res.headers()["cache-control"]).toContain("no-store");
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["strict-transport-security"]).toContain("max-age=");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("installable: manifest and icons resolve", async ({ request }) => {
  const manifest = await request.get("/manifest.webmanifest");
  expect(manifest.ok()).toBe(true);
  expect((await manifest.json()).name).toBe("Under");
  expect((await request.get("/icon.svg")).ok()).toBe(true);
  expect((await request.get("/apple-icon")).ok()).toBe(true);
});
