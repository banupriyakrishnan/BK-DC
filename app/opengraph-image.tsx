import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-static";
export const alt = siteConfig.seo.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const { person, hero, tagline } = siteConfig;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#2B0914",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ height: 10, width: "100%", background: "#EED6EC", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 80px", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 16,
                background: "#EED6EC",
                color: "#2B0914",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                fontWeight: 800,
              }}
            >
              {person.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 48, fontWeight: 800 }}>{person.name}</div>
              <div style={{ fontSize: 28, color: "#D9BCC9" }}>{person.title}</div>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 800, lineHeight: 1.15, marginTop: 64, maxWidth: 980 }}>
            {hero.heading}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: "auto" }}>
            <div style={{ width: 5, height: 40, background: "#EED6EC", marginRight: 20, display: "flex" }} />
            <div style={{ fontSize: 30, color: "#EFDDE2" }}>{tagline}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
