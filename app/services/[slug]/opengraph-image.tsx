import { ImageResponse } from "next/og";
import { services } from "@/content/services";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ServiceOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const title = service?.seo.h1 ?? copy.opengraph.description;
  const index = service?.index ?? "00";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "58px 68px", backgroundColor: "#0F1F17", color: "#FFFFFF", fontFamily: "Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#9CC7A8", fontSize: 16, letterSpacing: 5, textTransform: "uppercase" }}>{copy.opengraph.brandLine}</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div style={{ color: "#9CC7A8", fontSize: 20, letterSpacing: 4 }}>{index} / 06 · {copy.opengraph.productLine}</div>
          <div style={{ marginTop: 20, fontSize: 72, lineHeight: 1.03, fontWeight: 700, letterSpacing: -2 }}>{title}</div>
          <div style={{ marginTop: 20, fontSize: 25, color: "#DCEBE0" }}>{copy.opengraph.description}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #41644F", paddingTop: 20, color: "#DCEBE0", fontSize: 16 }}><span>{site.name}</span><span>COLORBENZ.COM</span></div>
        <div style={{ position: "absolute", right: 64, top: 54, width: 40, height: 40, display: "flex", borderTop: "1px solid #9CC7A8", borderRight: "1px solid #9CC7A8" }} />
        <div style={{ position: "absolute", left: 64, bottom: 54, width: 40, height: 40, display: "flex", borderBottom: "1px solid #9CC7A8", borderLeft: "1px solid #9CC7A8" }} />
      </div>
    ),
    { ...size },
  );
}
