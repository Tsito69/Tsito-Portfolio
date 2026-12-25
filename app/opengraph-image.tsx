import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Tsitoniaina Rianala – Développeur web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        background: "#fbfaff",
        color: "#000",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        ts<span style={{ position: "relative" }}>ı</span>to
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            fontSize: 42,
            fontWeight: 500,
            color: "#f00",
          }}
        >
          DÉVELOPPEUR WEB
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Tsitoniaina Rianala
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            fontWeight: 400,
            color: "#666",
          }}
        >
          Antananarivo, Madagascar
        </div>
      </div>
    </div>,
    { ...size },
  );
}
