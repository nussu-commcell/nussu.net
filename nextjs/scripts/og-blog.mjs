#!/usr/bin/env node
// Makes the blog link previews: public/og/blog/<photo>.jpg (1200x630, the photo full bleed, NUSSU logo top left).
// Photos come from src/content/blog-og.json. Only missing files are made; pass --force to remake all.
// Needs Chrome and the shared template tool on the laptop: python3 ~/Images/Logos/_tools/og_blog.py nussu ...
// Commit the JPEGs. A new issue needs nothing: it is matched to a photo by src/lib/blog-og.ts.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const pool = JSON.parse(readFileSync(join(root, "src/content/blog-og.json"), "utf8"));
const keys = new Set([...pool.themes, ...pool.weekThemes].flatMap((t) => t.photos).concat(pool.fallback));
const out = join(root, "public/og/blog");
mkdirSync(out, { recursive: true });
const force = process.argv.includes("--force");
const tool = join(homedir(), "Images/Logos/_tools/og_blog.py");

for (const key of [...keys].sort()) {
  const dest = join(out, `${key}.jpg`);
  if (!force && existsSync(dest)) continue;
  const src = ["nussu", "clubs", "residences"].map((d) => join(root, "public/images", d, `${key}.webp`)).find(existsSync);
  if (!src) throw new Error(`no photo for ${key} in public/images/{nussu,clubs,residences}`);
  execFileSync("python3", [tool, "nussu", "--image", src, "--out", dest], { stdio: "inherit" });
  console.log("made", dest);
}
