# 0001: Next.js, Supabase and Vercel

**Status:** accepted, 2026-11-30

## Decision

Build Under as one Next.js (App Router, TypeScript) app on Vercel, with Supabase for Postgres and anonymous sessions, Sentry for errors, and GitHub Actions for CI. The domain stays at Cloudflare and points at Vercel.

## Why

- One codebase serves pages and the small server API the game needs.
- Supabase is plain Postgres underneath, so the data can move later; it gives anonymous sessions and row-level security for free.
- Vercel gives a preview link per pull request, which is how the game gets tested on real phones.

## Costs

Vercel Hobby is non-commercial only, so production moves to Pro (about $20/month) before ads or payments. Supabase moves to Pro ($25/month) before launch for backups and no pausing.

## Alternatives considered

Cloudflare Workers for everything: cheaper at scale, more setup. Revisit if hosting costs grow.
