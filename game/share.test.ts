import { describe, expect, it } from "vitest";
import { shareText, squares } from "./share";

describe("share card", () => {
  it("turns rounds into squares that give nothing away", () => {
    expect(
      squares([
        { points: 88, busted: false },
        { points: 50, busted: false },
        { points: 10, busted: false },
        { points: 0, busted: true },
        { points: 75, busted: false },
      ]),
    ).toBe("🟩🟨⬜🟥🟩");
  });
  it("writes the share text", () => {
    const t = shareText(
      { day: 3, total: 318, beatPct: 90, streak: 3, rounds: [{ points: 0, busted: true }] },
      "https://x/r/1",
    );
    expect(t).toBe("Under #3\n🟥\n318/500 · beat 90% of the crowd\n3-day streak\nhttps://x/r/1");
    expect(t).not.toMatch(/\d{4,}/); // no answers or guesses
  });
});
