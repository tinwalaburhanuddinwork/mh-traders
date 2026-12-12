import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { business, businessLocationLine } from "@/lib/business";

export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/logo/mh-traders-logo.png"),
  );
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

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
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={logoSrc} width={220} height={220} alt="" />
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
    size,
  );
}
