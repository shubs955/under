/**
 * The site's public origin. Order: explicit NEXT_PUBLIC_SITE_URL, then
 * Vercel's production domain, then this deployment's URL, then localhost.
 * Empty strings count as unset (Vercel stores blank variables as "").
 */
export function siteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];
  for (const c of candidates) {
    if (!c) continue;
    try {
      return new URL(c);
    } catch {
      // ignore a malformed value and try the next one
    }
  }
  return new URL("http://localhost:3000");
}
