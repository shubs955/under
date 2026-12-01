/**
 * Browser error reporting. The Sentry SDK is large, so it loads after the game
 * is up and idle, and only when a DSN is configured. Errors in the first
 * second of a visit can be missed; that trade keeps the game screen inside its
 * JavaScript budget.
 */
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn && typeof window !== "undefined") {
  const start = () =>
    void import("@sentry/nextjs").then((Sentry) =>
      Sentry.init({
        dsn,
        environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? "development",
        tracesSampleRate: process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? 0.1 : 1,
      }),
    );
  if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 4000 });
  else setTimeout(start, 2000);
}
