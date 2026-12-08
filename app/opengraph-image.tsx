import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { copy } from "@/content/copy";

export const alt = `${site.name} — ${copy.opengraph.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "58px 68px", backgroundColor: "#0F1F17", color: "#FFFFFF", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#9CC7A8", fontSize: 17, letterSpacing: 5, textTransform: "uppercase" }}>{copy.opengraph.brandLine}</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 69, lineHeight: 1.02, fontWeight: 700, letterSpacing: -2 }}>{copy.opengraph.homeTitle}</div>
          <div style={{ marginTop: 24, fontSize: 24, color: "#9CC7A8" }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #41644F", paddingTop: 20, color: "#DCEBE0", fontSize: 16 }}>
          <span>{site.name}</span><span>{copy.opengraph.footerLine}</span>
        </div>
        <div style={{ position: "absolute", right: 64, top: 54, width: 40, height: 40, display: "flex", borderTop: "1px solid #9CC7A8", borderRight: "1px solid #9CC7A8" }} />
        <div style={{ position: "absolute", left: 64, bottom: 54, width: 40, height: 40, display: "flex", borderBottom: "1px solid #9CC7A8", borderLeft: "1px solid #9CC7A8" }} />
      </div>
    ),
    { ...size },
  );
}
