# 0006: Rate limits, Turnstile and an enforced security policy

Date: 2026-12-01. Status: accepted.

## Context

Before a public launch the play API needs basic protection from scripts:
flooding endpoints, and bulk-playing runs to fill the board.

## Decision

- **Rate limits in Postgres.** A fixed one-minute window per key, counted by
  `rate_hit()` so every serverless instance shares the count. Each write
  endpoint is limited per session and per IP (`lib/run/guard.ts`). IP caps
  are high (600 a minute on show and guess) so a school or office on one
  address still fits. If the counter fails, the request goes through. The
  nightly job sweeps windows older than an hour.
- **Turnstile on run start only.** Showing question 1 needs a Cloudflare
  Turnstile token once `TURNSTILE_SECRET_KEY` is set. The widget is invisible
  unless Cloudflare asks for a tap. Without keys (local, previews) it is off.
  CI runs with Cloudflare's public always-pass test keys.
- **Enforced CSP.** The policy moves from report-only to enforced. Inline
  scripts stay allowed, because nonces would force every page to render per
  request; scripts, frames and connections are limited to this site,
  Turnstile and Sentry, and the site can't be framed.

## Consequences

One extra database round trip per API call (two for session-limited ones,
run in parallel). Someone who clears cookies can still play twice a day;
that trade stays as decided in ADR 0005.
