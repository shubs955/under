"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// Vercel Web Analytics: cookieless page views. The admin page and the private
// test mode are left out so they don't count as players.
const PRIVATE = /^\/(admin|practice)(\/|$)/;

function beforeSend(event: BeforeSendEvent) {
  return PRIVATE.test(new URL(event.url).pathname) ? null : event;
}

// Only on Vercel, where /_vercel/insights exists (not locally or in CI).
const ON_VERCEL = !!process.env.NEXT_PUBLIC_VERCEL_ENV;

export function SiteAnalytics() {
  return ON_VERCEL ? <Analytics beforeSend={beforeSend} /> : null;
}
