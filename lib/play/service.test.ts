import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const { guess, show, PlayError } = await import("./service");
const { GuessResponse, ShowResponse, GRACE_MS } = await import("@/game/contract");

const everest = {
  id: "GEO-0001",
  topic: "Geography",
  difficulty: 1,
  text: "How tall is Mount Everest, in meters above sea level?",
  short: "Mount Everest",
  unit: "meters",
  answer: 8849,
  scale: "log" as const,
  spread: null,
};
const store = {
  questionFor: async (_d: number, slot: number) => (slot === 1 ? everest : null),
  questionById: async (id: string) => (id === everest.id ? everest : null),
};
const SECRET = "test-secret";
const T0 = Date.parse("2026-12-01T15:00:00Z");

describe("play service", () => {
  it("shows a question without its answer", async () => {
    const r = await show(store, 1, SECRET, T0);
    expect(ShowResponse.parse(r)).toBeTruthy();
    expect(JSON.stringify(r)).not.toContain("8849");
    expect(r.deadline - r.serverNow).toBe(20_000);
    expect(r.day).toBe(1);
  });

  it("scores a guess against the seed crowd", async () => {
    const { token } = await show(store, 1, SECRET, T0);
    const r = await guess(store, token, 8000, SECRET, T0 + 5000);
    expect(GuessResponse.parse(r)).toBeTruthy();
    expect(r).toMatchObject({ answer: 8849, busted: false, offBy: "10% under", crowdSize: 22_859 });
    expect(r.beat).toBeGreaterThan(0);
    expect(r.ghosts).toHaveLength(140);
    expect(r.points).toBe(Math.round((100 * r.beat) / r.crowdSize));
    expect(r.hill.density.length).toBeGreaterThan(10);
    expect(JSON.stringify(r.hill)).not.toContain("8849"); // shape only, no raw values
  });

  it("refuses a late guess but accepts one inside the grace window", async () => {
    const { token, deadline } = await show(store, 1, SECRET, T0);
    await expect(guess(store, token, 8000, SECRET, deadline + GRACE_MS - 1)).resolves.toBeTruthy();
    await expect(guess(store, token, 8000, SECRET, deadline + GRACE_MS + 1)).rejects.toMatchObject({
      code: "too_late",
    });
    await expect(guess(store, token, null, SECRET, deadline + 60_000)).resolves.toMatchObject({
      busted: true,
    });
  });

  it("refuses a forged or edited ticket", async () => {
    const { token } = await show(store, 1, SECRET, T0);
    await expect(guess(store, token, 8000, "other-secret", T0)).rejects.toBeInstanceOf(PlayError);
    const [body, sig] = token.split(".");
    const edited = JSON.parse(Buffer.from(body!, "base64url").toString());
    edited.deadline += 3_600_000;
    const forged = `${Buffer.from(JSON.stringify(edited)).toString("base64url")}.${sig}`;
    await expect(guess(store, forged, 8000, SECRET, T0 + 100_000)).rejects.toMatchObject({
      code: "bad_request",
    });
  });

  it("says when nothing is scheduled", async () => {
    await expect(show(store, 2, SECRET, T0)).rejects.toMatchObject({ code: "not_found" });
  });
});
