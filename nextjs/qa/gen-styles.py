# Generate src/app/fonts.css, src/app/tokens.css and src/app/presets.css from the captured Framer HTML.
#   python3 qa/gen-styles.py      (run from nextjs/ after qa/capture.mjs)
import re, glob, os
files = sorted(glob.glob("qa/framer/**/*.html", recursive=True))
css_all = []
for f in files:
    h = open(f).read()
    css_all.append("\n".join(re.findall(r"<style[^>]*>(.*?)</style>", h, re.S)))
css = "\n".join(css_all)

# Fonts: every @font-face, deduped, URLs pointed at /fonts/<file> when the file was downloaded.
faces, seen = [], set()
for m in re.finditer(r"@font-face\s*\{[^}]*\}", css):
    r = m.group(0)
    def loc(u):
        name = u.group(1).split("/")[-1]
        return f"url(/fonts/{name})" if os.path.exists("public/fonts/" + name) else u.group(0)
    r = re.sub(r"url\(\"?(https://[^)\"]+)\"?\)", loc, r)
    if r not in seen:
        seen.add(r); faces.append(r)
open("src/app/fonts.css", "w").write("/* Every @font-face the Framer site declares, self-hosted from public/fonts (qa/gen-styles.py). */\n" + "\n".join(faces) + "\n")

# Tokens: body{--token-...} rules.
tokens = {}
for m in re.finditer(r"body\{([^}]*--token-[^}]*)\}", css):
    for k, v in re.findall(r"(--token-[0-9a-f-]+):([^;]+)", m.group(1)):
        tokens.setdefault(k, v)
open("src/app/tokens.css", "w").write("/* Framer colour tokens (qa/gen-styles.py). var(--token-<id>, <fallback>) from Framer CSS pastes as-is. */\n:root {\n" + "".join(f"  {k}: {v};\n" for k, v in tokens.items()) + "}\n")

# Presets: walk the CSS with a brace parser; any rule whose selector has .framer-styles-preset-<id>
# becomes .p-<id>, inside the same @media wrapper.
def blocks(text):
    i, n = 0, len(text)
    while i < n:
        j = text.find("{", i)
        if j < 0: return
        sel = text[i:j].strip()
        depth, k = 1, j + 1
        while depth and k < n:
            if text[k] == "{": depth += 1
            elif text[k] == "}": depth -= 1
            k += 1
        yield sel, text[j + 1:k - 1]
        i = k
def conv(sel):
    return re.sub(r"\.framer-[A-Za-z0-9]+ \.framer-styles-preset-([a-z0-9]+)", r".p-\1", sel)
base, media, seen = [], {}, set()
for sel, body in blocks(css):
    if sel.startswith("@media"):
        for s2, b2 in blocks(body):
            if "framer-styles-preset-" in s2:
                r = f"{conv(s2)}{{{b2}}}"
                if (sel, r) not in seen: seen.add((sel, r)); media.setdefault(sel, []).append(r)
    elif "framer-styles-preset-" in sel and not sel.startswith("@"):
        r = f"{conv(sel)}{{{body}}}"
        if r not in seen: seen.add(r); base.append(r)
# Base rules first, then breakpoint overrides from widest to narrowest, so the overrides win.
def mx(q):
    m = re.search(r"max-width:\s*([0-9.]+)", q); return -float(m.group(1)) if m else 0
out = base + [f"{q}{{{''.join(rs)}}}" for q, rs in sorted(media.items(), key=lambda kv: mx(kv[0]))]
open("src/app/presets.css", "w").write("/* Framer text presets (qa/gen-styles.py): .framer-styles-preset-<id> == .p-<id>. Breakpoint overrides keep Framer's media queries. */\n" + "\n".join(out) + "\n")
print(len(faces), "faces,", len(tokens), "tokens,", len(out), "preset rules")
