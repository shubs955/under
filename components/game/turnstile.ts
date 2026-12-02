/**
 * Cloudflare Turnstile in the browser: fetches a one-time "not a bot" token
 * before question 1. Off (returns undefined) until the site key is set. The
 * widget stays invisible unless Cloudflare wants a tap, in which case a small
 * box appears at the bottom of the screen.
 */

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
let loading: Promise<TurnstileApi | null> | null = null;

function load(): Promise<TurnstileApi | null> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve(window.turnstile ?? null);
    s.onerror = () => {
      loading = null;
      resolve(null);
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Warm the script up early so question 1 doesn't wait for it. */
export function preloadTurnstile() {
  if (SITE_KEY) void load();
}

export async function turnstileToken(): Promise<string | undefined> {
  if (!SITE_KEY) return undefined;
  const ts = await load();
  if (!ts) return undefined;
  return new Promise((resolve) => {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:50;";
    document.body.appendChild(box);
    let id = "";
    const done = (token?: string) => {
      clearTimeout(timer);
      try {
        if (id) ts.remove(id);
      } catch {}
      box.remove();
      resolve(token);
    };
    const timer = setTimeout(() => done(undefined), 30_000);
    id = ts.render(box, {
      sitekey: SITE_KEY,
      appearance: "interaction-only",
      callback: (t: string) => done(t),
      "error-callback": () => done(undefined),
      "expired-callback": () => done(undefined),
    });
  });
}
