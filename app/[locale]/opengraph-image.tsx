import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";

export const alt = "Khmer Organic Cooperative: Traceable Cambodian ingredients for global buyers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

async function dataUrl(file: string, mime: string) {
  const buffer = await fs.readFile(path.join(process.cwd(), "public", "images", file));
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

/**
 * Share image: dark green panel with the white logo and the hero H1, next to
 * the hero photo. English for both locales (the share preview font has no
 * Khmer glyphs). Logo on dark green only, per the brand guide.
 */
export default async function OpengraphImage() {
  const [photo, logo] = await Promise.all([
    dataUrl("photos/hero-pepper-harvest-ladder.jpg", "image/jpeg"),
    dataUrl("logos/koc-logo-white.png", "image/png"),
  ]);

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#035C29" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 640,
          padding: "64px 56px 64px 72px",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={201} height={60} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 15,
              letterSpacing: 3,
              color: "#FBEB2A",
              fontWeight: 600,
              marginBottom: 24,
            }}
          >
            CAMBODIA · AGRICULTURAL INGREDIENTS · B2B EXPORT
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 60,
              lineHeight: 1.04,
              letterSpacing: -2,
            }}
          >
            <span style={{ fontWeight: 300 }}>Traceable&nbsp;</span>
            <span style={{ fontWeight: 700 }}>Cambodian&nbsp;</span>
            <span style={{ fontWeight: 300 }}>ingredients for global buyers</span>
          </div>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo}
        width={560}
        height={630}
        alt=""
        style={{
          objectFit: "cover",
          objectPosition: "60% 40%",
          borderTopLeftRadius: 280,
          borderTopRightRadius: 0,
        }}
      />
    </div>,
    size,
  );
}
