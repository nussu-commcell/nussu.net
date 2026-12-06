import { chromium } from "playwright";
const [route, ...ws] = process.argv.slice(2);
const slug = route.split("/").pop() || "index";
const b = await chromium.launch({ channel: "chromium" });
for (const w of ws.map(Number)) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto("http://localhost:3498" + route, { waitUntil: "load", timeout: 120000 });
  await p.waitForTimeout(3000);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 400) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(150); }
  await p.waitForTimeout(1500);
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  await p.screenshot({ path: `qa/shots/blog/${slug}-${w}.png`, fullPage: true });
  const r = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h1: document.querySelectorAll("h1").length, imgs: document.querySelectorAll("article img").length, broken: [...document.querySelectorAll("article img")].filter((i) => !i.naturalWidth).length, ctas: document.querySelectorAll("article a[href^=http]").length }));
  console.log(route, w, JSON.stringify(r));
  await ctx.close();
}
await b.close();
