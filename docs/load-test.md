# Load test

`scripts/load-test.ts` plays full days through the real API: state, five
show/guess pairs, finish and the board, with each virtual player on its own
IP. It refuses to run against the live site, because every virtual player
writes a real run.

```
npx tsx scripts/load-test.ts --base http://localhost:3300 --players 1000 --arrive 120 --think 6000
```

Arrivals are front-loaded (half in the first quarter of the window), like a
midnight rush. `--think` is the average milliseconds a player spends on each
question.

## Results so far (2026-12-02, local stack in a 2-CPU sandbox)

| Players | Arriving over | Peak playing | Requests/s | Finished | Errors | Guess p50 / p95 |
| ------: | ------------: | -----------: | ---------: | -------: | -----: | --------------: |
|       3 |           1 s |            3 |          – |   3 of 3 |      0 |   32 ms / 70 ms |
|     600 |          60 s |          547 |         65 |  579/600 |   0.3% |   2.8 s / 7.4 s |
|   1,000 |         120 s |          715 |         70 | 826/1000 |   1.6% |    4.3 s / 10 s |

Unloaded, every endpoint answers in 10 to 70 ms. Under load the sandbox tops
out at about 70 requests a second because the app, the load generator and
Postgres share two CPUs; the database API (PostgREST) uses the most CPU. The
errors are 503s from database calls timing out under that saturation; the
game shows "try again" for those.

What this tells us: correctness holds under concurrency. After the runs
above, all 1,628 finished runs had exactly five locked guesses, every run
total matched its guesses, and no player had two runs in a day and the cost is
about 60 database API calls per player per day. It doesn't tell us the
production ceiling: Vercel runs many app instances and Supabase Pro has its
own compute.

## Changes from this round

- Per-IP and per-session rate limits are counted in one database call
  (`rate_hit_many`) instead of two.
- Showing a question reads the day's questions once instead of twice, and
  only question 1 touches the player row.
- Locking a guess reads the run's guesses once afterwards instead of twice.

## Before launch

Run the same test against the empty Supabase production project through a
Vercel preview pointed at it, at 5,000 players over two minutes, then wipe
it. If the guess p95 is over a second there, the next step is moving each
play endpoint into a single database function (one call instead of five or
six).
