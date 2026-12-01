<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules (Under)

- `game/` is pure TypeScript: never import React, Next or Supabase there.
- Answers must never reach the browser before a guess locks. Never add client read access to `questions`.
- All schema changes are new files in `supabase/migrations/`; add or update pgTAP tests in `supabase/tests/database/`.
- Use the server clock; game days start at midnight America/New_York (`game/day.ts`).
- Seed output is golden-tested (`game/rng.test.ts`). Changing it requires a new seed model version.
- No em-dashes in user-facing copy.
- Before pushing: `npm run check`, `npm run db:test`, `npm run test:e2e`.
