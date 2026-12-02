# 0005: Saved runs and the anonymous session

**Status:** accepted, 2026-12-01

## Decision

- **Session:** a player is a random UUID in a signed, httpOnly cookie (`under_sid`), issued by the server the first time a question is shown. It is not a Supabase Auth user; the `players.id` foreign key to `auth.users` is dropped. The browser never talks to Supabase directly.
- **Run API** (`/api/v1/run/*`, logic in `lib/run/service.ts`):
  - `GET state` resumes the day: finished summary, an open question with its original deadline, or the next slot.
  - `POST show` records the question as shown with a 20 s deadline; slots go in order, and a reload returns the same deadline.
  - `POST guess` locks once. A retry or double tap gets the stored result. A guess after the deadline plus 1.5 s counts as no guess, and a question left open past its deadline is locked as a timeout the next time the player loads.
  - `POST finish` totals the day, ranks it against the house bots and other finished players, and stores it.
- **Scoring:** each guess is scored at lock-in against the 22,859 seeds plus every real guess locked on that question so far (`real_crowd` SQL function). Points are the share of that crowd beaten (0–100).
- **Bots:** seed _i_ on each question is bot _i_'s guess (`seedValues`). `prepareDay` writes the day's seed crowds and 22,859 bot totals. It runs from Vercel Cron once a day and on demand at the first finish, and is idempotent.
- **Summary:** the day's total out of 500 and the share of today's field with a lower total. No headcounts are shown (the architecture doc rules out fake player counts).

## Why

- **Why not Supabase Auth:** its anonymous sign-ups are rate-limited per IP (30 an hour by default), which a dorm or office network would hit at midnight. It also needs a dashboard switch, and it puts an auth round trip in front of the first question. Every read and write already goes through the server with the secret key, so Supabase Auth adds nothing yet.
- **Keeping the option open:** an optional sign-in to carry streaks across devices can still map an Auth user to a player later.

## Consequences

- **New player on a new browser:** clearing site data or opening a private window starts a new player who can play again. The architecture doc already accepts this.
- **Ghosts and the crowd hill:** both show the seed crowd only. Scoring includes real players. Once real players are a visible share of the crowd, both should include them.
- **Leaderboard data:** `runs.points_exact` and `bot_runs.points_exact` break ties for the phase 4 leaderboard.
