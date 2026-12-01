# Under

A daily guessing game at [playunder.io](https://playunder.io). Every answer is a number: get as close as you can without going over. Five questions a day, 20 seconds each, scored against the day's crowd.

The full design lives in the architecture doc (Claude Docs: "Under: system architecture"). This README covers running the code.

## Stack

Next.js 16 (App Router, TypeScript) on Vercel · Supabase (Postgres, anonymous sessions) · Sentry · GitHub Actions. DNS at Cloudflare.

## Layout

```
game/        pure TypeScript game logic: no React, no database. Unit-tested.
app/         Next.js pages and API routes (api/v1/...)
lib/         env validation, Supabase clients, shared server code
supabase/    migrations (schema + row-level security) and pgTAP tests
scripts/     question bank builder (Python) and the loader
data/        the built question bank and schedule
e2e/         Playwright tests on iPhone, Android and desktop sizes
docs/adr/    short records of big technical decisions
```

## Run it locally

Needs Node 22 and Docker.

```bash
npm install
npm run db:start                   # local Supabase in Docker, applies migrations
npx supabase status -o env         # copy the URL and keys into .env.local (see .env.example)
npm run bank:load                  # load 2,665 questions and the 533-day schedule
npm run dev                        # http://localhost:3000
```

## Checks

```bash
npm run check        # format, lint, types, unit tests
npm run db:test      # database constraints and row-level security (pgTAP)
npm run test:e2e     # Playwright on phone and desktop sizes
```

CI runs all three on every pull request. `main` is protected; every PR gets a Vercel preview link to try on a phone.

## Rules worth knowing

- **Answers never reach the browser before a guess locks.** The `questions` table is unreadable by clients; only server routes using the secret key can read it.
- **`game/` imports nothing from React or Supabase**, so scoring runs and tests anywhere.
- **Time comes from the server.** A game day starts at midnight America/New_York (`game/day.ts`).
- **Seeds are deterministic.** `game/rng.ts` has golden tests; changing seed output needs a new model version.
- Schema changes go in a new migration file (`npx supabase migration new <name>`), never by editing an old one.
