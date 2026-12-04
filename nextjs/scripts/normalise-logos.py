"""
Logos for the About grids and entity pages: background removed and every logo scaled to roughly the same visual weight.

- White backgrounds: the near-white area connected to the edge becomes transparent (white inside a crest stays).
- Coloured backgrounds (a logo drawn in white on a coloured square): the square is dropped and the white artwork is
  redrawn in the square's colour, so the logo keeps its colour on a white tile.
- Sizing: each logo is trimmed, then scaled on a 600x600 canvas so that its box area shrinks as its ink density grows
  (a solid disc ends up smaller than a thin letter), capped so nothing touches the edges.

Run: python3 scripts/normalise-logos.py '{"S4QIfZtFKD2rsOQlxzDILX4zVM.png":{"circle":0.82},"x9aOPvXkt69JUgIFEksI7Ffl31k.jpg":{"circle":0.86},"wJZMN85VIEKkJxzzSfOa2AdiI.jpg":{"weight":0.8},"D3w9kNXzhY70LObl03RPpjFg.jpg":{"weight":0.85},"ouNM63VjhixrbHHxtG25PqfNzN0.png":{"weight":0.85}}'
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

SRC, OUT, CANVAS = "public/framer", "public/images/logos", 600
OVERRIDE = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}

def load(f):
    im = Image.open(os.path.join(SRC, f)).convert("RGBA")
    if max(im.size) < 500:
        k = 500 / max(im.size)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    return np.asarray(im).astype(np.float32)

def border(a):
    return np.concatenate([a[:3].reshape(-1, 4), a[-3:].reshape(-1, 4), a[:, :3].reshape(-1, 4), a[:, -3:].reshape(-1, 4)])

def cut_white(a, tol=34):
    rgb, alpha = a[..., :3], a[..., 3].copy()
    near = (np.abs(255 - rgb).max(axis=2) < tol) | (alpha < 10)
    lab, n = ndimage.label(near)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    # soften the edge: pixels next to the background fade by how white they are
    ring = ndimage.binary_dilation(bg, iterations=2) & ~bg
    whiteness = 1 - np.clip(np.abs(255 - rgb).max(axis=2) / 90, 0, 1)
    alpha[bg] = 0
    alpha[ring] = alpha[ring] * (1 - 0.85 * whiteness[ring])
    out = a.copy(); out[..., 3] = alpha
    return out

def recolour(a, c):
    rgb = a[..., :3]
    c = np.array(c, np.float32)
    d = np.linalg.norm(rgb - c, axis=2) / max(np.linalg.norm(np.array([255, 255, 255]) - c), 1)
    alpha = np.clip(d, 0, 1) * a[..., 3]
    alpha[alpha < 0.08 * 255] = 0
    out = np.zeros_like(a); out[..., :3] = c; out[..., 3] = alpha
    return out

def circle(a, frac):
    h, w = a.shape[:2]; yy, xx = np.mgrid[:h, :w]
    r = frac * min(h, w) / 2
    m = (xx - w / 2) ** 2 + (yy - h / 2) ** 2 <= r * r
    out = a.copy(); out[..., 3] = np.where(m, out[..., 3], 0)
    return out

def place(a, weight=1.0):
    al = a[..., 3]
    ys, xs = np.where(al > 24)
    a = a[ys.min(): ys.max() + 1, xs.min(): xs.max() + 1]
    h, w = a.shape[:2]
    density = float((a[..., 3] / 255).sum() / (w * h))
    # target box area: a 330px square for a half-full logo, smaller for denser ones, larger for airy ones
    area = (330 ** 2) * (0.5 / max(density, 0.12)) ** 0.38 * weight
    k = (area / (w * h)) ** 0.5
    k = min(k, 0.88 * CANVAS / w, 0.80 * CANVAS / h)
    im = Image.fromarray(a.astype(np.uint8), ).resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
    c = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    c.paste(im, ((CANVAS - im.width) // 2, (CANVAS - im.height) // 2), im)
    return c, density

def main(files):
    os.makedirs(OUT, exist_ok=True)
    report = {}
    for f in files:
        a = load(f)
        o = OVERRIDE.get(f, {})
        b = border(a)
        med = np.median(b[:, :3], axis=0)
        spread = np.percentile(np.abs(b[:, :3] - med).max(axis=1), 75)
        if o.get("circle"):
            a = circle(a, o["circle"])
            mode = "circle"
        elif (med < 225).any() and spread < 40 and b[:, 3].mean() > 200:
            a = recolour(a, o.get("colour", med)); mode = "recoloured"
        else:
            a = cut_white(a, o.get("tol", 34)); mode = "white cut"
        img, dens = place(a, o.get("weight", 1.0))
        name = os.path.splitext(f)[0]
        img.save(os.path.join(OUT, name + ".webp"), "WEBP", quality=92, method=6)
        report[f] = f"{mode}, density {dens:.2f}"
    print(json.dumps(report, indent=1))

if __name__ == "__main__":
    import re
    d = open("src/components/about/data.ts").read()
    files = []
    for nm in ("COMMITTEES", "CLUBS", "ASSOCIATES"):
        i = d.find(f"export const {nm}"); j = d.find("];", i)
        files += re.findall(r'file: "([^"]+)"', d[i:j])
    main(files)
