import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#EED6EC",
          color: "#2B0914",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        {siteConfig.person.monogram}
      </div>
    ),
    size,
  );
}
