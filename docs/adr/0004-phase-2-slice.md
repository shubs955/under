# 0004: The phase 2 play slice

**Status:** accepted, 2026-12-01

## Decision

The guess and reveal screen ships as a vertical slice before runs and guesses are stored.

- **Rendering:** plain Canvas 2D (`components/game/scene.ts`), no PixiJS. The lake art is drawn exactly as supplied, with its 12 frames played forward then backward so the loop never jumps. Falling chunks are cut from the art itself.
- **Server timer without tables:** `POST /api/v1/play/show` returns the question (never the answer) plus a signed ticket holding the question id and the server deadline. `POST /api/v1/play/guess` checks the signature and the deadline (with a 1.5 s grace window), then returns the answer, the score against the seed crowd and 140 crowd quantiles for the ghosts. The ticket is signed with a key derived from `SUPABASE_SECRET_KEY`, so no new secret is needed.
- **Seed crowd:** `game/seed.ts` (model `seed-v1`, 22,859 seeds) is generated on demand and cached per server instance.
- **Browser bundle:** the browser checks API responses with a light shape check instead of Zod; the server validates every response against the shared Zod schemas before sending it. Sentry's browser SDK loads after the page is idle.

## Why

Phase 2's goal is a screen that feels right on real phones. Storing runs needs anonymous sessions and one-run-per-day rules, which are phase 3 and 4 work; the signed ticket keeps the answer and the timer server-side in the meantime.

## Consequences

- During phase 2 anyone can replay today's questions, and nothing is saved. Phase 3 replaces the ticket with rows in `runs` and `guesses` and reads seeds from `seed_crowds`.
- The game screen ships about 180 KB of gzipped JavaScript, of which about 13 KB is the game; the rest is React and the Next.js runtime. The 150 KB budget in the architecture doc needs revisiting against that baseline.
