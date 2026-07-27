import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants";

export const alt = "AMESA Limpopo — Mathematics Education in Limpopo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #07122D 0%, #1E4FA8 100%)",
          color: "white",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.12,
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div style={{ position: "absolute", right: 64, top: 48, fontSize: 120, opacity: 0.1 }}>
          π
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 120, fontSize: 96, opacity: 0.1 }}>
          ∑
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            position: "relative",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#C8102E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontFamily: "monospace",
            }}
          >
            ∑
          </div>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, position: "relative" }}>
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              maxWidth: 920,
            }}
          >
            Mathematics education across Limpopo
          </div>
          <div style={{ fontSize: 28, color: "#DBEAFE", maxWidth: 860, lineHeight: 1.35 }}>
            Olympiads, problem-solving, workshops, and resources for teachers and learners.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#BFDBFE", position: "relative" }}>
          Polokwane · Limpopo · South Africa
        </div>
      </div>
    ),
    { ...size },
  );
}
