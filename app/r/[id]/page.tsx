import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { squares } from "@/game/share";
import { sharedResult } from "@/lib/run/public";
import styles from "./share.module.css";
import { Wordmark } from "@/components/Wordmark";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const r = await sharedResult(id);
  if (!r) return { title: "A day of Under" };
  const title = `Under #${r.day}: ${r.total}/500`;
  const description = `${squares(r.rounds)} · beat ${r.beatPct}% of the crowd. Get as close as you can without going over.`;
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

async function Result({ params }: Props) {
  const { id } = await params;
  const r = await sharedResult(id);
  if (!r)
    return (
      <div className={styles.card}>
        <p className={styles.kicker}>THAT RESULT ISN&apos;T HERE</p>
        <Link href="/" className={styles.play}>
          PLAY TODAY&apos;S UNDER
        </Link>
      </div>
    );
  return (
    <div className={styles.card}>
      <p className={styles.kicker}>
        UNDER #{r.day}
        {r.initials ? ` · ${r.initials}` : ""}
      </p>
      <p className={styles.total}>
        {r.total}
        <span> / 500</span>
      </p>
      <p className={styles.squares} aria-label="How each question went">
        {squares(r.rounds)}
      </p>
      <p className={styles.line}>BEAT {r.beatPct}% OF THE CROWD</p>
      {r.streak > 1 ? <p className={styles.kicker}>{r.streak}-DAY STREAK</p> : null}
      <Link href="/" className={styles.play}>
        PLAY TODAY&apos;S UNDER
      </Link>
      <p className={styles.fine}>Five numbers a day. Get as close as you can without going over.</p>
    </div>
  );
}

export default function SharedResult(props: Props) {
  return (
    <main className={styles.page}>
      <div className={styles.logo}>
        <Wordmark className={styles.mark} />
      </div>
      <Suspense fallback={<div className={styles.card} />}>
        <Result {...props} />
      </Suspense>
    </main>
  );
}
