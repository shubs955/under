import { ImageResponse } from "next/og";
import { sharedResult } from "@/lib/run/public";

export const alt = "A day of Under";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const color = (r: { points: number; busted: boolean }) =>
  r.busted ? "#e40058" : r.points >= 75 ? "#58d854" : r.points >= 40 ? "#f8d800" : "#bcbcbc";

/** The preview card a share link unfurls into: total, squares, no answers. */
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await sharedResult(id);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "70px 90px",
        background: "linear-gradient(#3c7882, #1a1a2e)",
        color: "#fcfcfc",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ width: 150, height: 16, background: "#f8d800", marginBottom: 18 }} />
      <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1.1 }}>Under</div>
      {r ? (
        <div style={{ display: "flex", flexDirection: "column", marginTop: 56 }}>
          <div style={{ fontSize: 40, color: "#bcbcbc" }}>
            {`#${r.day}${r.initials ? ` · ${r.initials}` : ""}`}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", marginTop: 10 }}>
            <span style={{ fontSize: 150, fontWeight: 800, color: "#f8d800", lineHeight: 1 }}>{r.total}</span>
            <span style={{ fontSize: 56, color: "#bcbcbc", marginLeft: 16 }}>/ 500</span>
          </div>
          <div style={{ display: "flex", marginTop: 26 }}>
            {r.rounds.map((x, i) => (
              <div key={i} style={{ width: 70, height: 70, marginRight: 16, background: color(x) }} />
            ))}
          </div>
          <div style={{ fontSize: 40, marginTop: 26 }}>{`Beat ${r.beatPct}% of the crowd`}</div>
        </div>
      ) : (
        <div style={{ fontSize: 48, marginTop: 40 }}>Get as close as you can without going over.</div>
      )}
    </div>,
    size,
  );
}
