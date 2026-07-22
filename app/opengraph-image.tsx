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
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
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
              fontSize: 22,
            }}
          >
            AL
          </div>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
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
            Olympiads, workshops, conferences, and resources for teachers and learners.
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#BFDBFE" }}>Polokwane · Limpopo · South Africa</div>
      </div>
    ),
    { ...size },
  );
}
