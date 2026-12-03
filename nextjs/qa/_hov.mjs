import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const targets = {
  row: { sel: 'a[href*="blog/"]', f: (e) => { const p = e.querySelector("p").getBoundingClientRect().left.toFixed(1); const h = e.querySelector("h3"); const sv = e.querySelector("svg"); return [p, h.getBoundingClientRect().left.toFixed(1), getComputedStyle(h).color, sv ? getComputedStyle(sv.parentElement).opacity : "-"].join(" "); } },
  logo: { sel: 'a[href*="Resilience%20Fund"]', f: (e) => getComputedStyle(e).transform },
  logo2: { sel: 'a[href*="forms.office.com"]', f: (e) => getComputedStyle(e).transform },
  acad: { sel: 'a[href*="ay2024-2025.pdf"]', f: (e) => getComputedStyle(e).transform },
  well: { sel: 'a[href*="uhc/billing-insurance"]', f: (e) => getComputedStyle(e).transform },
};
const b = await chromium.launch({ channel: "chromium" });
const res = {};
for (const [name, base] of [["live", "https://heartwarming-alpaca-329630.framer.app"], ["ours", "http://localhost:3400"]]) {
  const ctx = await b.newContext({ viewport: { width: +process.argv[2] || 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(base + "/resources", { waitUntil: "load", timeout: 120000 });
  await p.waitForTimeout(2500);
  await p.addStyleTag({ content: "#__framer-badge-container,#__framer-editorbar,nextjs-portal{display:none!important}" });
  for (const [k, t] of Object.entries(targets)) {
    const idx = await p.evaluate((sel) => [...document.querySelectorAll(sel)].findIndex((e) => e.offsetParent && e.getBoundingClientRect().width > 0), t.sel);
    if (idx < 0) { (res[k] ??= {})[name] = "not visible"; continue; }
    const el = p.locator(t.sel).nth(idx);
    await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(3500);
    const box = await el.boundingBox();
    await p.mouse.move(2, 2); await p.waitForTimeout(700);
    await p.evaluate(({ sel, idx, src }) => { const f = eval("(" + src + ")"); const e = document.querySelectorAll(sel)[idx]; window.__r = []; window.__go = true; const loop = () => { if (window.__go) { window.__r.push([performance.now(), f(e)]); requestAnimationFrame(loop); } }; loop(); window.__ph = performance.now(); }, { sel: t.sel, idx, src: t.f.toString() });
    const t0 = await p.evaluate(() => performance.now());
    await p.mouse.move(box.x + box.width / 2, box.y + Math.min(box.height / 2, 60));
    await p.waitForTimeout(1600);
    const t1 = await p.evaluate(() => performance.now());
    await p.mouse.move(2, 2); await p.waitForTimeout(1600);
    const rec = await p.evaluate(() => { window.__go = false; return window.__r; });
    const at = (t, m) => (rec.find((r) => r[0] - t >= m) || [0, "?"])[1];
    (res[k] ??= {})[name] = { in: [100, 200, 400, 1500].map((m) => m + ": " + at(t0, m)), out: [100, 200, 400, 1500].map((m) => m + ": " + at(t1, m)) };
  }
  await ctx.close();
}
await b.close();
writeFileSync("/tmp/hov-" + (process.argv[2] || 1440) + ".json", JSON.stringify(res, null, 1));
