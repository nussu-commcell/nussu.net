// Live vs ours, viewport by viewport while scrolling, at several widths. Writes side-by-side frames
// (live left, ours right) to qa/out/side/<slug>-<w>-<n>.jpg and prints a pixel-diff % per frame.
//   node qa/side.mjs <path> [widths=390,430,768,1000,1024,1280,1366,1440] [step=0.8 (viewport fraction)]
// Env: LIVE_URL, OURS_URL. Both pages are scrolled the same way (smoothly, in 150px steps) so
// scroll-driven effects line up; tickers and timed loops can still differ in phase.
import { chromium } from "playwright";
import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
const [path = "/", ws = "390,430,768,1000,1024,1280,1366,1440", step = "0.8"] = process.argv.slice(2);
const LIVE = (process.env.LIVE_URL || "https://heartwarming-alpaca-329630.framer.app").replace(/\/$/, "");
const OURS = (process.env.OURS_URL || "http://localhost:3400").replace(/\/$/, "");
const slug = (path.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "home");
mkdirSync("qa/out/side", { recursive: true });
const TMP = mkdtempSync(join(tmpdir(), "side-")); // private per run, so parallel runs never collide
const b = await chromium.launch({ channel: "chromium" });
const HIDE = "#__framer-badge-container,#__framer-editorbar,nextjs-portal,[data-nextjs-toast]{display:none!important}";
async function frames(url, w, h, tag) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, timezoneId: "Asia/Singapore", isMobile: w < 810, hasTouch: w < 810 });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "load", timeout: 120000 }); await p.waitForTimeout(2500);
  await p.addStyleTag({ content: HIDE });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const out = []; let y = 0, n = 0;
  while (true) {
    await p.screenshot({ path: join(TMP, `${tag}-${n}.png`) }); out.push(join(TMP, `${tag}-${n}.png`));
    if (y + h >= H) break;
    const ny = Math.min(H - h, y + Math.round(h * +step));
    for (let s = y + 150; s < ny; s += 150) { await p.mouse.wheel(0, 150); await p.waitForTimeout(40); }
    await p.evaluate((v) => scrollTo(0, v), ny); await p.waitForTimeout(900); y = ny; n++;
  }
  await ctx.close(); return { out, H };
}
for (const w of ws.split(",").map(Number)) {
  const h = w < 810 ? 844 : 900;
  const [a, c] = await Promise.all([frames(LIVE + path, w, h, `l${w}`), frames(OURS + path, w, h, `o${w}`)]);
  const n = Math.max(a.out.length, c.out.length);
  const res = execFileSync("python3", ["-c", `
from PIL import Image, ImageChops
import sys
a=${JSON.stringify(a.out)}; c=${JSON.stringify(c.out)}; r=[]
for i in range(${n}):
  A=Image.open(a[min(i,len(a)-1)]).convert('RGB'); C=Image.open(c[min(i,len(c)-1)]).convert('RGB')
  S=Image.new('RGB',(A.width*2+12,A.height),(255,0,255)); S.paste(A,(0,0)); S.paste(C,(A.width+12,0))
  S.save('qa/out/side/${slug}-${w}-%02d.jpg'%i,quality=70)
  d=ImageChops.difference(A,C).convert('L'); r.append('%.1f'%(100*sum(1 for p in d.getdata() if p>40)/(A.width*A.height)))
print(' '.join(r))`]).toString().trim();
  console.log(`${w}: height live ${a.H} ours ${c.H}  frame diff% ${res}`);
}
await b.close();
