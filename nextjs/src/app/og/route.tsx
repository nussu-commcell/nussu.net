import { ImageResponse } from "next/og";
import { FRUTIGER_BOLD_B64, WORDMARK_PNG_B64 } from "./assets";

/**
 * Share image for pages without a photo of their own: /og?title=<Title>&eyebrow=<Section>
 * 1200x630, NUSSU look (ground #fafafa, Frutiger Bold title, navy wordmark, orange accent).
 */
const W = 1200;
const H = 630;
const INK = "#111";
const GROUND = "#fafafa";
const ORANGE = "#ef7b00";
const GREY = "#808080";

const clean = (v: string | null, max: number, fallback: string) => {
  const s = (v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  return s || fallback;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clean(searchParams.get("title"), 90, "NUS Students' Union (NUSSU)");
  const eyebrow = clean(searchParams.get("eyebrow"), 40, "NUSSU");

  const font = Buffer.from(FRUTIGER_BOLD_B64, "base64");
  const markSrc = `data:image/png;base64,${WORDMARK_PNG_B64}`;

  const size = title.length <= 24 ? 124 : title.length <= 44 ? 100 : title.length <= 64 ? 82 : 68;

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", flexDirection: "column", justifyContent: "space-between", background: GROUND, padding: "64px 80px 72px 80px", fontFamily: "Frutiger Bold", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 24, height: H, background: ORANGE }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <img src={markSrc} width={217} height={60} alt="" />
          <div style={{ display: "flex", fontSize: 30, color: GREY, letterSpacing: 1 }}>nussu.net</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, color: ORANGE, textTransform: "uppercase", letterSpacing: 4, marginBottom: 28 }}>{eyebrow}</div>
          <div style={{ display: "flex", fontSize: size, lineHeight: 1.1, color: INK, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
        </div>
      </div>
    ),
    { width: W, height: H, fonts: [{ name: "Frutiger Bold", data: font.buffer.slice(font.byteOffset, font.byteOffset + font.byteLength) as ArrayBuffer, weight: 400, style: "normal" }], headers: { "cache-control": "public, max-age=31536000, immutable" } },
  );
}
