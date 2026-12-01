import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#10131a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ color: "#f6f3ec", fontSize: 96, fontWeight: 800, lineHeight: 1 }}>U</div>
      <div style={{ width: 110, height: 10, borderRadius: 5, background: "#ff5a36" }} />
    </div>,
    size,
  );
}
