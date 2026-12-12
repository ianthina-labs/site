import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #9A7BFF 0%, #7B4EFF 48%, #4B2FC4 100%)",
          color: "#F7F5FC",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "rgba(247,245,252,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            I
          </div>
          <div style={{ fontSize: 36, fontWeight: 650, letterSpacing: -1 }}>
            Ianthina Labs
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 650,
              letterSpacing: -2.5,
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            Post-quantum account security for Monad
          </div>
          <div style={{ fontSize: 28, opacity: 0.9, maxWidth: 820 }}>
            ML-DSA tooling as a bridge to native quantum-resistant accounts —
            testnet only, unaudited.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
