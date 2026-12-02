import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "../legal.module.css";

export const metadata: Metadata = { title: "Terms · Under" };

export default function Terms() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link href="/" className={styles.back}>
          ← Back to the game
        </Link>
        <h1>Terms</h1>
        <p className={styles.updated}>Last updated {SITE.updated}</p>

        <p>By playing Under you agree to these terms. If you don&apos;t agree, please don&apos;t play.</p>

        <h2>The game</h2>
        <p>
          Under is free. Each day there are five questions. You score by guessing close to each answer without
          going over, compared with today&apos;s crowd: real players plus computer-generated house players.
        </p>

        <h2>Play fair</h2>
        <ul>
          <li>One run per person per day.</li>
          <li>No bots, scripts or automated play, and no tampering with the game or its servers.</li>
          <li>Initials must not be offensive. We may remove initials or runs that break these rules.</li>
        </ul>

        <h2>Answers and corrections</h2>
        <p>
          Answers come from public sources and we check them, but mistakes happen. If an answer turns out to
          be wrong, we may correct it or void the question and rescore that day for everyone. Leaderboard
          places can change as a result.
        </p>

        <h2>No guarantees</h2>
        <p>
          The game is provided as it is, without warranties of any kind. It may be unavailable at times, and
          it may change or end. To the extent the law allows, we aren&apos;t liable for any loss that comes
          from playing or not being able to play.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>

        {SITE.contactEmail ? (
          <p>
            Questions? Write to <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
          </p>
        ) : null}
        <p>
          See also the <Link href="/privacy">privacy page</Link>.
        </p>
      </div>
    </main>
  );
}
