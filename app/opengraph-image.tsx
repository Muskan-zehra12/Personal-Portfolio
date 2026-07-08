import { ImageResponse } from "next/og";
import { owner } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #05070d 0%, #0f172a 55%, #111827 100%)",
          color: "white",
          fontFamily: "Arial",
        }}
      >
        <div style={{ fontSize: 28, color: "#67e8f9", marginBottom: 24 }}>{owner.title}</div>
        <div style={{ fontSize: 78, fontWeight: 700, lineHeight: 1.05 }}>{owner.name}</div>
        <div style={{ fontSize: 34, color: "#cbd5e1", marginTop: 28, maxWidth: 900 }}>{owner.summary}</div>
      </div>
    ),
    size,
  );
}
