import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "../legal.module.css";
import { DeleteMyData } from "./DeleteMyData";

export const metadata: Metadata = { title: "Privacy · Under" };

export default function Privacy() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link href="/" className={styles.back}>
          ← Back to the game
        </Link>
        <h1>Privacy</h1>
        <p className={styles.updated}>Last updated {SITE.updated}</p>

        <p>
          Under is a daily guessing game. There are no accounts, no ads and no tracking across other sites.
          Here is everything we keep and why.
        </p>

        <h2>What we store</h2>
        <ul>
          <li>
            <strong>A random session ID</strong> in a cookie on your browser, so the game knows it&apos;s you
            when you come back. It isn&apos;t tied to your name, email or phone, and it lasts up to 400 days.
          </li>
          <li>
            <strong>Your guesses and scores</strong> for each day you play, and your streak.
          </li>
          <li>
            <strong>Three initials</strong>, if you choose to put them on the leaderboard. Everyone can see
            them there.
          </li>
          <li>
            <strong>Your sound setting</strong>, saved in your browser only.
          </li>
        </ul>

        <h2>What we use briefly</h2>
        <ul>
          <li>
            <strong>Your IP address</strong>, to stop anyone flooding the game with requests. It&apos;s
            counted in one-minute windows and the counts are cleared within a day.
          </li>
          <li>
            <strong>Cloudflare Turnstile</strong> checks that a real browser is starting the game, using
            signals from your browser. It doesn&apos;t show a puzzle and isn&apos;t used for advertising.
          </li>
        </ul>

        <h2>Who handles it</h2>
        <p>
          The game runs on Vercel (hosting), Supabase (the database) and Cloudflare (bot checks and the
          domain). Vercel also counts page views without cookies, so we know how many people visit. If the
          game crashes, an error report goes to Sentry so we can fix it. These companies process data only to
          run the game. We don&apos;t sell or share your data with anyone else.
        </p>

        <h2>The house crowd</h2>
        <p>
          Your score compares you with today&apos;s crowd: real players plus a large group of
          computer-generated &quot;house&quot; players. House players appear on the leaderboard with their own
          initials.
        </p>

        <h2>Children</h2>
        <p>
          Under isn&apos;t made for children under 13, and we don&apos;t knowingly collect anything from them.
        </p>

        <h2>Delete your data</h2>
        <p>
          This deletes the scores, streak and initials for this browser, and forgets its session. If you play
          again, you start fresh.
        </p>
        <DeleteMyData />

        {SITE.contactEmail ? (
          <>
            <h2>Questions</h2>
            <p>
              Write to <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
            </p>
          </>
        ) : null}
        <p>
          See also the <Link href="/terms">terms</Link>.
        </p>
      </div>
    </main>
  );
}
