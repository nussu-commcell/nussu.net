// Full-page reference screenshots of the Framer site: node qa/shoot.mjs <width> [routes]
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const SRC = process.env.LIVE_URL || "https://heartwarming-alpaca-329630.framer.app";
const w = Number(process.argv[2] || 1440);
const routes = process.argv[3] ? process.argv[3].split(",") : readFileSync("qa/framer/routes.txt", "utf8").split("\n").filter(Boolean);
const b = await chromium.launch({ channel: "chromium" });
let i = 0;
await Promise.all(Array.from({ length: 5 }, async () => { while (i < routes.length) { const r = routes[i++];
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, timezoneId: "Asia/Singapore" }); const p = await ctx.newPage();
  await p.goto(SRC + r, { waitUntil: "load", timeout: 120000 }); await (typeof page!=="undefined"?page:p).waitForTimeout(2500);
  await p.addStyleTag({ content: "#__framer-badge-container{display:none!important}" });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(70); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1200);
  const slug = r === "/" ? "home" : r.slice(1).replace(/\//g, "-");
  await p.screenshot({ path: `qa/shots/${slug}-${w}.jpg`, fullPage: true, quality: 60, type: "jpeg" });
  console.log(r, H); await ctx.close(); } }));
await b.close();
