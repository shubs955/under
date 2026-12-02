import type { Metadata } from "next";
import { Game } from "@/components/game/Game";

// TEMPORARY private test mode. Remove before launch (see lib/run/practice.ts).
export const metadata: Metadata = { title: "Under · test mode", robots: { index: false, follow: false } };

export default function Practice() {
  return (
    <main>
      <h1 className="sr-only">Under test mode</h1>
      <Game practice />
    </main>
  );
}
