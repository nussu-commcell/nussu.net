// Viewport frames while scrolling (shows scroll-driven and sticky sections): node qa/frames.mjs <url> <w> <out-prefix> [step]
import { chromium } from "playwright";
const [url, w = "1440", out, step = "900"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chromium" });
const ctx = await b.newContext({ viewport: { width: +w, height: 900 }, timezoneId: "Asia/Singapore" });
const p = await ctx.newPage();
await p.goto(url, { waitUntil: "load", timeout: 120000 }); await p.waitForTimeout(3000);
await p.addStyleTag({ content: "#__framer-badge-container,nextjs-portal{display:none!important}" });
const H = await p.evaluate(() => document.documentElement.scrollHeight);
let n = 0;
for (let y = 0; y < H; y += +step) {
  for (let s = y - +step + 150; s <= y; s += 150) { await p.mouse.wheel(0, 0); await p.evaluate((s) => scrollTo(0, s), Math.max(0, s)); await p.waitForTimeout(60); }
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}-${String(n++).padStart(2, "0")}.jpg`, type: "jpeg", quality: 55 });
}
console.log(H, n); await b.close();
