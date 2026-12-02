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
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
});

test("the enforced security policy blocks nothing the game needs", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text());
  });
  // The play API is mocked so this runs without a database; the page, its
  // scripts, art, fonts and (when configured) Turnstile all load for real.
  const now = Date.now();
  await page.route("**/api/v1/run/state", (r) =>
    r.fulfill({
      json: {
        day: 1,
        slots: 5,
        total: 0,
        rounds: [],
        open: null,
        nextSlot: 1,
        finished: null,
        serverNow: now,
      },
    }),
  );
  let showBody: { slot: number; turnstile?: string } | null = null;
  await page.route("**/api/v1/run/show", (r) => {
    showBody = r.request().postDataJSON();
    return r.fulfill({
      json: {
        day: 1,
        slot: 1,
        slots: 5,
        question: {
          id: "T-1",
          text: "How many?",
          short: null,
          topic: "T",
          unit: null,
          scale: "log",
          difficulty: 2,
        },
        deadline: Date.now() + 20_000,
        serverNow: Date.now(),
      },
    });
  });
  await page.goto("/");
  await expect(page.getByTestId("ready")).toBeVisible();
  await page.getByRole("button", { name: "START" }).click();
  await expect(page.getByTestId("question")).toBeVisible({ timeout: 30_000 });
  expect(violations).toEqual([]);
  // With a Turnstile site key built in (CI uses Cloudflare's always-pass test key),
  // starting the day sends a token; without one, it sends none.
  if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) expect(showBody!.turnstile).toBeTruthy();
  else expect(showBody!.turnstile).toBeUndefined();
});

test("rate limits answer 429 once a session floods an endpoint", async ({ request }) => {
  const health = await (await request.get("/api/v1/health")).json();
  test.skip(health.db.status !== "ok", "needs a database");
  // Finishing needs a session; 11 finishes in a minute is over the session cap of 10.
  await request.post("/api/v1/run/show", { data: { slot: 1 } });
  const codes: number[] = [];
  for (let i = 0; i < 11; i++) codes.push((await request.post("/api/v1/run/finish", { data: {} })).status());
  expect(codes.slice(0, 10)).not.toContain(429);
  expect(codes[10]).toBe(429);
  const body = await (await request.post("/api/v1/run/finish", { data: {} })).json();
  expect(body.error).toBe("rate_limited");
});

test("installable: manifest and icons resolve", async ({ request }) => {
  const manifest = await request.get("/manifest.webmanifest");
  expect(manifest.ok()).toBe(true);
  expect((await manifest.json()).name).toBe("Under");
  expect((await request.get("/icon.svg")).ok()).toBe(true);
  expect((await request.get("/apple-icon")).ok()).toBe(true);
});

test("admin endpoints are closed without the admin session", async ({ request }) => {
  expect((await request.get("/api/v1/admin/day")).status()).toBe(404);
  expect(
    (await request.post("/api/v1/admin/void", { data: { day: 1, questionId: "X", voided: true } })).status(),
  ).toBe(404);
  expect((await request.post("/api/v1/admin/login", { data: { key: "wrong" } })).status()).toBe(400);
});

test("delete my data removes this browser's run and session", async ({ request }) => {
  const health = await (await request.get("/api/v1/health")).json();
  test.skip(health.db.status !== "ok", "needs a database");
  const show = await request.post("/api/v1/run/show", { data: { slot: 1 } });
  expect(show.ok()).toBe(true);
  const del = await request.post("/api/v1/me/delete");
  expect(await del.json()).toEqual({ deleted: true });
  const again = await request.post("/api/v1/me/delete");
  expect(await again.json()).toEqual({ deleted: false });
});
