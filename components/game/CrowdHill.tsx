"use client";

import { useEffect, useRef } from "react";
import styles from "./game.module.css";
import type { GuessResponse } from "@/game/contract";

/**
 * The crowd as a pixel hill in the result box. Grass and soil under the
 * answer, a pink crumbling slope past it, the flag on the edge, and you
 * standing where you guessed. Guesses between you and the flag (the ones that
 * beat you) are drawn in shadow, so the lit ground is what you beat.
 */

const GROW = 0.7; // seconds for the hill to rise

let heroImg: HTMLImageElement | null = null;
function hero() {
  if (!heroImg && typeof Image !== "undefined") {
    heroImg = new Image();
    heroImg.src = "/art/hero.png";
  }
  return heroImg && heroImg.complete && heroImg.naturalWidth ? heroImg : null;
}

export function CrowdHill({
  hill,
  busted,
  pixelFont,
}: {
  hill: GuessResponse["hill"];
  busted: boolean;
  pixelFont: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const g = el.getContext("2d");
    if (!g) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now();

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      const cw = el.clientWidth,
        H = el.clientHeight || 96;
      if (cw && (el.width !== Math.round(cw * dpr) || el.height !== Math.round(H * dpr))) {
        el.width = Math.round(cw * dpr);
        el.height = Math.round(H * dpr);
      }
      // The hill fills the box: chunkier pixels and a bigger character when there's room.
      const P = H >= 160 ? 6 : 4,
        u = P / 4;
      const CAP = 12; // caption text size, CSS px
      const TOP = H - (CAP + 8) - Math.round(36 * u); // room for the caption and for you and the flag above the peak
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.imageSmoothingEnabled = false;
      g.clearRect(0, 0, cw, H);
      const k = still ? 1 : Math.min(1, t / GROW);
      const e = 1 - Math.pow(1 - k, 3);
      const cols = Math.max(1, Math.floor(cw / P));
      const base = H;
      const d = hill.density;
      const hAt = (c: number) => {
        const v = d[Math.min(d.length - 1, Math.max(0, Math.floor(((c + 0.5) / cols) * d.length)))] ?? 0;
        return Math.max(1, Math.round((v * TOP * e) / P)) * P;
      };
      const ax = Math.round(hill.answerAt * cols);
      const yx = hill.youAt === null ? null : Math.min(cols - 1, Math.round(hill.youAt * cols));

      for (let c = 0; c < cols; c++) {
        const h = hAt(c),
          x = c * P,
          over = c >= ax;
        const ahead = !over && !busted && yx !== null && c > yx;
        for (let y = base - h, r = 0; y < base; y += P, r++) {
          if (over) g.fillStyle = r === 0 ? "#ff7a9c" : (r + c) % 2 ? "#5a2848" : "#4a2040";
          else if (ahead)
            g.fillStyle =
              r === 0
                ? "#5a7a6c"
                : r === 1
                  ? "#3c5a50"
                  : ["#4a4060", "#40385a", "#383050"][Math.min(2, (r - 2) >> 2)]!;
          else
            g.fillStyle =
              r === 0
                ? "#58d854"
                : r === 1
                  ? "#00a800"
                  : ["#a8682c", "#8c5020", "#7c3c00"][Math.min(2, (r - 2) >> 2)]!;
          g.fillRect(x, y, P, P);
        }
        if (c === ax) {
          g.fillStyle = "#1a1a2e";
          g.fillRect(x, base - h, 2, h);
        }
      }

      // crumbs tumbling off the edge
      g.fillStyle = "#ff7a9c";
      if (!still)
        for (let i = 0; i < 3; i++) {
          const f = (t * 0.6 + i / 3) % 1,
            edgeH = hAt(ax);
          g.globalAlpha = 1 - f;
          g.fillRect(ax * P + 4 + i * 5, Math.round((base - edgeH + f * (edgeH + 4)) / 2) * 2, 3, 3);
        }
      g.globalAlpha = 1;

      // the flag on the answer
      const fx = ax * P,
        fy = base - Math.max(hAt(ax - 1), hAt(ax));
      const fh = Math.round(26 * u),
        fp = Math.round(4 * u);
      g.fillStyle = "#fcfcfc";
      g.fillRect(fx - 1, fy - fh, 2, fh);
      g.fillStyle = "#e40058";
      g.fillRect(fx + 1, fy - fh, 10 * u, fp);
      g.fillRect(fx + 1, fy - fh + fp, 6 * u, fp);
      g.fillRect(fx + 1, fy - fh + 2 * fp, 2 * u, fp);

      // you
      if (yx !== null) {
        const px = yx * P + P / 2,
          py = base - hAt(yx);
        const img = hero();
        if (!busted && img) {
          const w = 16 * 0.7 * u,
            ht = 45 * 0.7 * u;
          g.drawImage(img, 62, 2, 16, 45, px - w / 2, py - ht, w, ht);
        } else {
          const bob = still ? 0 : Math.round(Math.sin(t * 5) * 2);
          g.fillStyle = "#f8d800";
          g.fillRect(px - 4 * u, py - 14 * u + bob, 8 * u, 4 * u);
          g.fillRect(px - 2 * u, py - 10 * u + bob, 4 * u, 4 * u);
        }
      }

      g.font = `${CAP}px ${pixelFont}`;
      g.textBaseline = "top";
      g.fillStyle = "#bcbcbc";
      g.fillText("THE CROWD", 0, 2);
      g.textAlign = "right";
      g.fillStyle = "#ff7a9c";
      g.fillText(`${hill.wentOver}% WENT OVER`, cw, 2);
      g.textAlign = "left";

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [hill, busted, pixelFont]);

  return (
    <canvas
      ref={ref}
      className={styles.hill}
      role="img"
      aria-label={`How the crowd guessed. ${hill.wentOver}% went over the answer.`}
    />
  );
}
