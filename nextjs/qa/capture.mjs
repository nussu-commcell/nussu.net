// Capture the Framer publish: SSR HTML per route, route modules, images and fonts.
//   node qa/capture.mjs            (run from nextjs/)
// Writes qa/framer/<path>.html, routes.txt, modules.txt, route-modules.txt, images.txt, fonts.txt,
// downloads images to public/framer/ and fonts to public/fonts/, modules to qa/framer-src/.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname } from "node:path";
const SRC = process.env.LIVE_URL || "https://heartwarming-alpaca-329630.framer.app";
const sm = await (await fetch(SRC + "/sitemap.xml")).text();
const routes = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => p !== "/404");
routes.push("/404");
const imgs = new Set(), fonts = new Set(), mods = new Set(), rm = [];
for (const r of routes) {
  const res = await fetch(SRC + r);
  const html = await res.text();
  const f = "qa/framer" + (r === "/" ? "/index" : r) + ".html";
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html);
  for (const m of html.matchAll(/https:\/\/framerusercontent\.com\/images\/[A-Za-z0-9_-]+\.[a-z0-9]+/g)) imgs.add(m[0]);
  for (const m of html.matchAll(/https:\/\/framerusercontent\.com\/(?:assets|third-party-assets)\/[^"')\s]+\.(?:woff2?|ttf|otf)/g)) fonts.add(m[0]);
  for (const m of html.matchAll(/https:\/\/fonts\.gstatic\.com\/[^"')\s]+\.(?:woff2?|ttf)/g)) fonts.add(m[0]);
  const ms = [...html.matchAll(/framerusercontent\.com\/sites\/[A-Za-z0-9]+\/([^"'\s]+\.mjs)/g)].map((m) => m[1]);
  ms.forEach((m) => mods.add(m));
  rm.push(`${r}: ${[...new Set(ms)].join(" ")}`);
  console.log(res.status, r, html.length);
}
writeFileSync("qa/framer/routes.txt", routes.filter((r) => r !== "/404").join("\n") + "\n");
writeFileSync("qa/framer/route-modules.txt", rm.join("\n") + "\n");
writeFileSync("qa/framer/modules.txt", [...mods].sort().join("\n") + "\n");
writeFileSync("qa/framer/images.txt", [...imgs].sort().join("\n") + "\n");
writeFileSync("qa/framer/fonts.txt", [...fonts].sort().join("\n") + "\n");
const site = (await (await fetch(SRC + "/")).text()).match(/framerusercontent\.com\/sites\/([A-Za-z0-9]+)\//)[1];
mkdirSync("qa/framer-src", { recursive: true }); mkdirSync("public/framer", { recursive: true }); mkdirSync("public/fonts", { recursive: true });
async function get(url, out) { if (existsSync(out)) return; const r = await fetch(url); if (!r.ok) { console.log("FAIL", r.status, url); return; } writeFileSync(out, Buffer.from(await r.arrayBuffer())); }
const q = [...[...mods].map((m) => [`https://framerusercontent.com/sites/${site}/${m}`, `qa/framer-src/${m}`]),
  ...[...imgs].map((u) => [/\.(svg|gif)$/.test(u) ? u : u + "?scale-down-to=2048", "public/framer/" + u.split("/").pop()]),
  ...[...fonts].map((u) => [u, "public/fonts/" + u.split("/").pop()])];
let i = 0;
await Promise.all(Array.from({ length: 8 }, async () => { while (i < q.length) { const [u, o] = q[i++]; await get(u, o); } }));
console.log(`routes ${routes.length}, modules ${mods.size}, images ${imgs.size}, fonts ${fonts.size}`);
