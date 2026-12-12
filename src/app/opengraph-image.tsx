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
          background: "#110E1C",
          color: "#F7F5FC",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          borderBottom: "4px solid #7B4EFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, opacity: 0.7 }}>
          IANTHINA LABS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 920,
            }}
          >
            Quantum-safe accounts for Monad
          </div>
          <div style={{ fontSize: 26, opacity: 0.72, maxWidth: 820 }}>
            Hybrid ECDSA + ML-DSA-44 tooling. Testnet only. Unaudited.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
