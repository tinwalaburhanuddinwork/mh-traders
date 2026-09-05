import { ImageResponse } from "next/og";
import { business, businessLocationLine } from "@/lib/business";

export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f7f5f2",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          boxSizing: "border-box",
          fontFamily: "sans-serif",
          color: "#1b1815",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              background: "#17140f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#c6984c",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            MH
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>{business.name}</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 1000,
          }}
        >
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15 }}>
            {`Bearings, Conveyor Belts, Seals & Power Transmission`}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#57514a",
              marginTop: 20,
            }}
          >
            {`Trusted industrial trading partner — ${business.experienceLabel} of experience · ${businessLocationLine()}`}
          </div>
        </div>
        <div style={{ fontSize: 20, color: "#8a8177" }}>
          {`bearings · conveyor belts · seals · O-rings · couplings · tools`}
        </div>
      </div>
    ),
    size
  );
}