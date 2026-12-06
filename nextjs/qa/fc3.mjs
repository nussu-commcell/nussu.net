import { chromium } from "playwright";
const [route, ...ws] = process.argv.slice(2);
const slug = route.slice(1);
const b = await chromium.launch({ channel: "chromium", args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
for (const w of ws.map(Number)) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto("http://localhost:3498" + route, { waitUntil: "load", timeout: 120000 });
  await p.waitForTimeout(5000);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  await p.screenshot({ path: `qa/shots/redesign3/${slug}-top-${w}.png` });
  for (let y = 0; y < H; y += 500) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(1500);
  await p.screenshot({ path: `qa/shots/redesign3/${slug}-${w}.png`, fullPage: true });
  const r = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h1: document.querySelectorAll("h1").length, canvas: !!document.querySelector("canvas") }));
  console.log(route, w, JSON.stringify(r));
  await ctx.close();
}
await b.close();
