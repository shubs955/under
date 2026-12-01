# 0003: A fixed seed crowd of 22,859 bots

**Status:** accepted, 2026-11-30

## Decision

Every question has a seed crowd of 22,859 synthetic guesses, generated deterministically from the question ID and a model version (`game/rng.ts`). Real players are added on top; seeds are not removed as real players arrive. The size is one config value and stays until changed.

Seed _i_ on each of the day's five questions belongs to bot _i_, so each bot has a full day's score and fixed initials, and bots appear on the leaderboard beside real players. Everyone shows as three initials. How to play states plainly that the crowd includes house bots. No fake player counts are shown anywhere.

## Why

Even the first player should land in a full room, and a mixed board of initials keeps the leaderboard alive before there are many real players, without pretending bots are people.

## Consequences

- Seeds are stored per scheduled day as sorted arrays (`seed_crowds`), not as 61 million rows.
- Real-player analytics never include seeds.
- The seed model must be refit from real data after the first few hundred runs, since seeds decide most ranks for a long time.
