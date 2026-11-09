import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

/* ========================================================================
   Link-preview image (Open Graph)
   ========================================================================
   The card shown when the site is shared on Telegram, Facebook, etc.
   Text-only: name, role, bio and domain on the dark theme background.
   All text comes from siteConfig, so editing the bio updates the card.
   ======================================================================== */

const displayName = `${siteConfig.name}${siteConfig.nickname ? ` (${siteConfig.nickname})` : ""}`;

export const alt = `${displayName} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Dark theme colors from globals.css
const BG = "#09090B";
const TEXT = "#FAFAFA";
const MUTED = "#A1A1AA";
const ACCENT = "#60A5FA";

export default function OpengraphImage() {
  const domain = new URL(siteConfig.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 88px",
          background: BG,
          color: TEXT,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 36 }}>
            <div style={{ width: 22, height: 22, borderRadius: 5, background: ACCENT }} />
            <div style={{ fontSize: 30, color: ACCENT, letterSpacing: 1 }}>{siteConfig.title}</div>
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {displayName}
          </div>
          <div style={{ marginTop: 32, maxWidth: 940, fontSize: 32, lineHeight: 1.45, color: MUTED }}>
            {siteConfig.bio}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: TEXT }}>{domain}</div>
      </div>
    ),
    size
  );
}
