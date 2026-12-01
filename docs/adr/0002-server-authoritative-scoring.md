# 0002: The server decides every score

**Status:** accepted, 2026-11-30

## Decision

The browser never sees an answer before its guess locks, and never computes a score that counts. The server stores the guess, enforces the 20-second deadline with its own clock, scores it against the crowd at that moment, and returns the result. The browser uses the same `game/` code only to animate what the server decided.

A run's score is final when the player finishes. The only exception is an admin correction of a wrong answer, which rescores that day and is logged in `admin_actions`.

## Why

A daily game with a leaderboard is only fun if it can't be trivially cheated. Keeping answers and scoring on the server closes the obvious holes (reading answers from the page, pausing the timer, editing scores).

## Consequences

Every reveal waits on a network round trip, so the front end hides it with an anticipation animation, and the guess endpoint has a 200 ms p95 budget.
