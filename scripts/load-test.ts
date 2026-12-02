/**
 * Load test: N players arrive over a window (the midnight rush) and each
 * plays a full day through the real API: state, five show/guess pairs,
 * finish, the board. Run it against a LOCAL stack, never the live site,
 * since every virtual player writes a real run.
 *
 *   npx tsx scripts/load-test.ts --base http://localhost:3300 --players 5000 --arrive 120
 *
 * Each player sends its own X-Forwarded-For so per-IP limits behave as they
 * would for real people on different networks.
 */

type Stat = { ms: number[]; errors: Map<string, number> };

const args = new Map<string, string>();
for (let i = 2; i < process.argv.length; i += 2)
  args.set(process.argv[i]!.replace(/^--/, ""), process.argv[i + 1]!);
const BASE = args.get("base") ?? "http://localhost:3300";
const PLAYERS = Number(args.get("players") ?? 500);
const ARRIVE_S = Number(args.get("arrive") ?? 60);
const THINK_MS = Number(args.get("think") ?? 1500);
const BYPASS = process.env.VERCEL_BYPASS; // Vercel's protection bypass for automation, for previews

if (/^https:\/\/(under-smoky\.vercel\.app|(www\.)?playunder\.io)/.test(BASE)) {
  console.error("Refusing to load test the live site. Point --base at a local stack or a preview.");
  process.exit(1);
}

const stats = new Map<string, Stat>();
const stat = (k: string) => {
  let s = stats.get(k);
  if (!s) stats.set(k, (s = { ms: [], errors: new Map() }));
  return s;
};

async function call(name: string, path: string, init: RequestInit, jar: { cookie: string }, ip: string) {
  const t = performance.now();
  try {
    const res = await fetch(BASE + path, {
      ...init,
      headers: {
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...(jar.cookie ? { cookie: jar.cookie } : {}),
        "x-forwarded-for": ip,
        "x-load-test-ip": ip,
        ...(BYPASS ? { "x-vercel-protection-bypass": BYPASS } : {}),
      },
    });
    const set = res.headers.get("set-cookie");
    if (set) jar.cookie = set.split(";")[0]!;
    const body = await res.json().catch(() => null);
    stat(name).ms.push(performance.now() - t);
    if (!res.ok) {
      const k = `${res.status} ${(body as { error?: string } | null)?.error ?? ""}`.trim();
      stat(name).errors.set(k, (stat(name).errors.get(k) ?? 0) + 1);
      return null;
    }
    return body as Record<string, unknown>;
  } catch (e) {
    stat(name).ms.push(performance.now() - t);
    const k = (e as Error).message.slice(0, 40);
    stat(name).errors.set(k, (stat(name).errors.get(k) ?? 0) + 1);
    return null;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const think = () => sleep(THINK_MS * (0.5 + Math.random()));

let finished = 0;
async function player(i: number) {
  const jar = { cookie: "" };
  const ip = `10.${(i >> 16) & 255}.${(i >> 8) & 255}.${i & 255}`;
  await call("state", "/api/v1/run/state", { method: "GET" }, jar, ip);
  for (let slot = 1; slot <= 5; slot++) {
    const show = await call(
      "show",
      "/api/v1/run/show",
      { method: "POST", body: JSON.stringify({ slot }) },
      jar,
      ip,
    );
    if (!show) return;
    await think();
    // A guess spread over several orders of magnitude, like a real crowd.
    const value = Math.round(10 ** (Math.random() * 6)) || 1;
    const g = await call(
      "guess",
      "/api/v1/run/guess",
      { method: "POST", body: JSON.stringify({ slot, value }) },
      jar,
      ip,
    );
    if (!g) return;
  }
  const fin = await call("finish", "/api/v1/run/finish", { method: "POST", body: "{}" }, jar, ip);
  if (fin) finished++;
  await call("leaderboard", "/api/v1/leaderboard", { method: "GET" }, jar, ip);
}

const pct = (xs: number[], p: number) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))]!;
};

async function main() {
  const t0 = performance.now();
  let inFlight = 0;
  let peak = 0;
  const runs: Promise<void>[] = [];
  for (let i = 0; i < PLAYERS; i++) {
    // Arrivals front-loaded like a midnight rush: half in the first quarter of the window.
    const at = ARRIVE_S * 1000 * Math.pow(i / PLAYERS, 2);
    runs.push(
      sleep(at).then(async () => {
        inFlight++;
        peak = Math.max(peak, inFlight);
        await player(i);
        inFlight--;
      }),
    );
  }
  const ticker = setInterval(() => {
    const reqs = [...stats.values()].reduce((a, s) => a + s.ms.length, 0);
    console.log(
      `${((performance.now() - t0) / 1000).toFixed(0)}s  playing ${inFlight}  finished ${finished}  requests ${reqs}`,
    );
  }, 10_000);
  await Promise.all(runs);
  clearInterval(ticker);

  const secs = (performance.now() - t0) / 1000;
  const total = [...stats.values()].reduce((a, s) => a + s.ms.length, 0);
  const errs = [...stats.values()].reduce((a, s) => a + [...s.errors.values()].reduce((x, y) => x + y, 0), 0);
  console.log(
    `\n${PLAYERS} players, arrivals over ${ARRIVE_S}s, took ${secs.toFixed(0)}s; peak ${peak} playing at once`,
  );
  console.log(
    `${finished} finished a full day; ${total} requests (${(total / secs).toFixed(0)}/s avg); ${errs} errors`,
  );
  console.log("\nendpoint      count     p50     p95     p99   errors");
  for (const [k, s] of stats)
    console.log(
      `${k.padEnd(12)} ${String(s.ms.length).padStart(6)} ${pct(s.ms, 50).toFixed(0).padStart(6)}ms ${pct(s.ms, 95).toFixed(0).padStart(6)}ms ${pct(s.ms, 99).toFixed(0).padStart(6)}ms   ${[...s.errors].map(([e, n]) => `${e}×${n}`).join(", ") || "0"}`,
    );
}

void main();
