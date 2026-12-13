import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import { PHONE_DISPLAY } from "@/lib/format";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — Motorbikes for sale in Tanzania`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Generate the share card once per language at build time. Without this the
// PNG was re-rendered (Satori + resvg, CPU-heavy) on every crawler/share hit.
export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "sw" }];
}

const [bike, mark] = await Promise.all([
  readFile(join(process.cwd(), "assets/og/hero-bike.png"), "base64"),
  readFile(join(process.cwd(), "public/logo-mark.png"), "base64"),
]);

/** Share card used by WhatsApp, Facebook, X etc. when a page has no photo of its own. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#123cb0", color: "#ffffff", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 760, height: 760, borderRadius: 9999, background: "#e30d19", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 620 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={`data:image/png;base64,${mark}`} height={84} alt="" />
            <div style={{ display: "flex", flexDirection: "column", fontSize: 40, fontWeight: 900, lineHeight: 0.9, textTransform: "uppercase" }}>
              <span>Pikipiki</span>
              <span style={{ color: "#e30d19" }}>Market</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 0.95, textTransform: "uppercase" }}>{lang === "sw" ? "Pikipiki mpya na zilizotumika" : "Motorbikes for sale in Tanzania"}</div>
            <div style={{ display: "flex", marginTop: 20, fontSize: 28, color: "#dbe7ff" }}>{lang === "sw" ? "Tunafikisha Tanzania nzima na nje" : "New & used · Tanzania & beyond"}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 30, fontWeight: 800 }}>
            <span>{PHONE_DISPLAY}</span>
            <span style={{ color: "#dbe7ff", fontWeight: 400 }}>www.pikipikimarket.com</span>
          </div>
        </div>
        <img src={`data:image/png;base64,${bike}`} width={640} height={596} alt="" style={{ position: "absolute", right: -30, bottom: 10, objectFit: "contain" }} />
      </div>
    ),
    size,
  );
}
