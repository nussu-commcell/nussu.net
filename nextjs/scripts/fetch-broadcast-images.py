#!/usr/bin/env python3
"""Download every poster named in docs/research/broadcast-issues.json once, convert to webp, and write
src/content/broadcasts/issues.json with local paths and sizes.

Raw downloads go to a scratch folder first (untrusted data, never opened by anything but ImageMagick):
  RAW=/private/tmp/claude-502/nussu-blog-raw  (override with env RAW)
Output: public/images/blog/<code>/<name>.webp, long side <= MAXPX, quality Q (env MAXPX, Q).

Run:  python3 -I scripts/fetch-broadcast-images.py
Items are joined with src/content/broadcasts/items.json (by normalised title) to carry the club-page link.
"""
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = Path(os.environ.get("RAW", "/private/tmp/claude-502/nussu-blog-raw"))
OUT_IMG = ROOT / "public" / "images" / "blog"
MAXPX = int(os.environ.get("MAXPX", "1000"))
Q = int(os.environ.get("Q", "75"))
SRC = ROOT / "docs" / "research" / "broadcast-issues.json"
OLD = ROOT / "src" / "content" / "broadcasts" / "items.json"
DEST = ROOT / "src" / "content" / "broadcasts" / "issues.json"
UA = {"User-Agent": "Mozilla/5.0 (compatible; nussu-rebuild-archive/1.0)"}


def norm(t: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", t.lower())


def raw_name(url: str) -> str:
    m = re.search(r"/edm_images/(\d{6})/(.+)$", url)
    return f"{m.group(1)}__{m.group(2)}" if m else re.sub(r"\W+", "_", url)


def fetch(url: str):
    dest = RAW / raw_name(url)
    if dest.exists() and dest.stat().st_size > 0:
        return url, True
    cands = [url]
    m = re.search(r"/edm_images/(\d{6})/(.+)$", url)
    if m:  # the two hosts hold the same folders; try the other one if the first 404s
        cands.append(f"https://nussuwebsite-broadcast-1bx.pages.dev/edm_images/{m.group(1)}/{m.group(2)}")
        cands.append(f"https://nussu.org.sg/broadcast/edm_images/{m.group(1)}/{m.group(2)}")
    for c in cands:
        for _ in range(3):
            try:
                req = urllib.request.Request(c.replace(" ", "%20"), headers=UA)
                with urllib.request.urlopen(req, timeout=120) as r:
                    data = r.read()
                    ct = r.headers.get("content-type", "")
                if data and ct.startswith("image/"):
                    dest.write_bytes(data)
                    return url, True
            except urllib.error.HTTPError as e:
                if e.code in (403, 404, 410):
                    break
            except Exception:
                pass
    return url, False


def convert(url: str):
    m = re.search(r"/edm_images/(\d{6})/(.+)$", url)
    code, fname = m.group(1), m.group(2)
    stem = re.sub(r"[^a-z0-9]+", "-", Path(fname).stem.lower()).strip("-") or "image"
    ext = Path(fname).suffix.lower().lstrip(".")
    return code, stem, ext


def main():
    RAW.mkdir(parents=True, exist_ok=True)
    issues = json.loads(SRC.read_text(encoding="utf-8"))
    urls = sorted({u for v in issues.values() for it in v["items"] for u in it["images"]})
    print(f"{len(urls)} unique images", file=sys.stderr)
    with ThreadPoolExecutor(8) as ex:
        ok = dict(ex.map(fetch, urls))
    missing = [u for u, g in ok.items() if not g]
    print(f"downloaded {len(urls) - len(missing)}, failed {len(missing)}", file=sys.stderr)
    for u in missing:
        print("MISSING", u, file=sys.stderr)

    # local names, unique per code folder
    taken: dict[tuple[str, str], str] = {}
    mapping: dict[str, dict] = {}
    total = 0
    for u in urls:
        if not ok[u]:
            continue
        code, stem, ext = convert(u)
        name = stem
        if (code, name) in taken and taken[(code, name)] != u:
            name = f"{stem}-{ext}"
        taken[(code, name)] = u
        out = OUT_IMG / code / f"{name}.webp"
        out.parent.mkdir(parents=True, exist_ok=True)
        src = RAW / raw_name(u)
        r = subprocess.run(
            ["magick", f"{src}[0]", "-auto-orient", "-background", "white", "-alpha", "remove", "-alpha", "off",
             "-resize", f"{MAXPX}x{MAXPX}>", "-strip", "-quality", str(Q), "-define", "webp:method=5", str(out)],
            capture_output=True, text=True,
        )
        if r.returncode != 0 or not out.exists():
            print("CONVERT FAIL", u, r.stderr[:200], file=sys.stderr)
            continue
        w, h = map(int, subprocess.check_output(["magick", "identify", "-format", "%w %h", str(out)], text=True).split())
        mapping[u] = {"src": f"/images/blog/{code}/{name}.webp", "w": w, "h": h}
        total += out.stat().st_size
    print(f"converted {len(mapping)} images, {total / 1e6:.1f} MB (max {MAXPX}px, q{Q})", file=sys.stderr)

    old = json.loads(OLD.read_text(encoding="utf-8"))
    result = {}
    for code, v in issues.items():
        ent = {}
        for o in old.get(code, []):
            ent[norm(o["title"])] = o
        items = []
        for it in v["items"]:
            imgs = [mapping[u] for u in it["images"] if u in mapping]
            o = ent.get(norm(it["title"])) if it["title"] else None
            row = {
                "section": it["section"],
                "title": it["title"],
                "org": it["org"],
                "text": it["text"],
                "images": imgs,
                "ctas": it["ctas"],
            }
            if o and o.get("entity"):
                row["entity"] = o["entity"]
            items.append(row)
        result[code] = items
    covers = {}
    for code, items in result.items():
        for it in items:
            if it["images"]:
                covers[code] = it["images"][0]
                break
    (ROOT / "src" / "content" / "broadcasts" / "covers.json").write_text(
        json.dumps(covers, separators=(",", ":")) + "\n", encoding="utf-8")
    DEST.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"wrote {DEST} ({DEST.stat().st_size // 1024} KB)", file=sys.stderr)


if __name__ == "__main__":
    main()
