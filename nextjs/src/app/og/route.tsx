import { ImageResponse } from "next/og";
import { LOGO_SVG_B64, MANROPE_EXTRABOLD_B64, MANROPE_REGULAR_B64 } from "./assets";

/**
 * Link preview card for pages without a photo: /og?title=<Title>&desc=<One line>&path=</page>
 * 1200x630, the shared page layout (same as the library card nussu-og-page-template.html):
 * orange bar on the left, logo top left, title, one-line description, url bottom left. Manrope, navy on white.
 * Pages build the url with ogCardImage() in src/lib/og-card.ts; /og?title=...&eyebrow=... links shared earlier still draw (no description).
 */
const W = 1200;
const H = 630;
const INK = "#0B1B3A";
const MUTED = "#4A556B";
const ORANGE = "#F28C00";
const LOGO_H = 52;
const LOGO_W = Math.round((LOGO_H * 1667) / 452); // viewBox 1667x452

const clean = (v: string | null, max: number, fallback = "") => {
  const s = (v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  return s || fallback;
};

const toBuffer = (b64: string) => {
  const b = Buffer.from(b64, "base64");
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clean(searchParams.get("title"), 90, "NUS Students' Union (NUSSU)");
  const desc = clean(searchParams.get("desc"), 160);
  const rawPath = clean(searchParams.get("path"), 100);
  const path = rawPath.startsWith("/") && rawPath !== "/" ? rawPath : "";
  const url = `nussu.net${path}`;

  const n = title.length;
  const size = n <= 28 ? 72 : n <= 44 ? 62 : n <= 64 ? 52 : 44;

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: "flex", background: "#FFFFFF", color: INK, fontFamily: "Manrope", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 12, height: H, background: ORANGE }} />
        <div style={{ position: "absolute", top: 64, right: 72, bottom: 60, left: 84, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <img src={`data:image/svg+xml;base64,${LOGO_SVG_B64}`} width={LOGO_W} height={LOGO_H} alt="" style={{ alignSelf: "flex-start" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -0.02 * size, maxWidth: 1010 }}>{title}</div>
            {desc ? <div style={{ display: "flex", marginTop: 22, fontSize: 28, lineHeight: 1.35, color: MUTED, maxWidth: 900, fontWeight: 400 }}>{desc}</div> : null}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: MUTED, fontWeight: 400 }}>{url}</div>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Manrope", data: toBuffer(MANROPE_REGULAR_B64), weight: 400, style: "normal" },
        { name: "Manrope", data: toBuffer(MANROPE_EXTRABOLD_B64), weight: 800, style: "normal" },
      ],
      headers: { "cache-control": "public, max-age=31536000, immutable" },
    },
  );
}
