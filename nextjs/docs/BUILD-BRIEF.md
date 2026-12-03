# Build brief: 1:1 Next.js rebuild of nussu.net

nussu.net is a static Framer export on Netlify. The source of truth is the Framer publish of
30 May 2026 at **https://heartwarming-alpaca-329630.framer.app** (same publish as the export). This
folder rebuilds it in Next.js 16 (App Router) + React 19 so it looks and behaves **identically**:
same layout at every width, same copy, same images, same hover, scroll and appear animations.
No redesign. Allowed changes: real UI bugs (say what you changed and why in your report), the
"Offical" typo (already fixed in `src/lib/site.ts`), relative links (use absolute `/about`).

## Stack and conventions

- Next.js 16 App Router, React 19, TypeScript, **CSS Modules** (`X.module.css` next to `X.tsx`).
  No Tailwind. Read `src/app/globals.css`, `tokens.css`, `presets.css` first.
- Server components by default; `"use client"` only for interactive or animated parts.
- Animation: `motion` (`import { motion, useScroll, useTransform } from "motion/react"`). Framer
  springs map directly (`{ type: "spring", bounce, duration }` / `{ stiffness, damping, mass }`).
  Scroll effects (`useScroll` + `useTransform`, sticky sections, scroll-coloured text, ticker text)
  are ported from the Framer source values.
- **Breakpoints (Framer, desktop first):** desktop >= 1440, laptop 1280..1439.98, tablet
  810..1279.98, phone <= 809.98. Use `@media (max-width: 1439.98px)`, `(max-width: 1279.98px)`,
  `(max-width: 809.98px)` as the page's Framer CSS does. Text presets switch at 1439/809.
- **Colours:** `var(--token-<id>, #fallback)` exactly as Framer writes them (tokens in `tokens.css`).
  Main ones: ground `#fafafa`, text `#111`, grey `gray`, NUS blue `#003d7c`, orange `#ef7b00`.
- **Text presets:** `.framer-styles-preset-abc` in the Framer HTML == `className="p-abc"` here
  (globals.css turns the preset variables into real styles). Inline `--framer-*` overrides on the
  Framer element still have to be applied on top (set the same CSS variables on your element).
- **Fonts** are self-hosted in `src/app/fonts.css` under Framer's family names ("Frutiger Bold",
  "Manrope", "Manrope Variable", "Inter", "Satoshi", "Plus Jakarta Sans", ...). Use the exact
  `font-family` strings from the Framer CSS.
- **Images** are in `public/framer/<file>` (same filename as framerusercontent.com, max 2048px).
  Use plain `<img src="/framer/<file>">` with Framer's `alt`, `object-fit`, `object-position`,
  `loading`. Missing one? `curl -o public/framer/<f> "https://framerusercontent.com/images/<f>?scale-down-to=2048"`.
  Videos/other assets: download into `public/framer/` too, never hotlink framerusercontent.
- Every section root gets `data-section="<Framer layer name>"` (e.g. `data-section="Key Events"`) so
  `qa/compare.mjs` pairs it with `[data-framer-name]` on the live page.
- Links: Framer writes `./work/x`; use `/work/x`. External links keep `target`/`rel` as Framer has them.
- Embeds (Instagram posts, YouTube, forms): port them as the same embed (iframe/blockquote + script).

## The page frame

Every route except `/fop` renders inside `<Page>` (`src/components/shell/Page.tsx`): fixed
**Navigation**, your sections inside `<main>`, then the sticky orange **Footer**. Do not add them
yourself. `/fop` is a standalone page with its own header: it does not use `<Page>`.

Per-route metadata: `export const metadata` with `title` (use `pageTitle("About")` or
`itemTitle(name)` from `src/lib/site.ts`), `description` (Framer's), `alternates.canonical` (the
path), and the Framer OG image when the page has its own.

## Reference material (read, do not guess)

| What | Where |
|---|---|
| Live page | `https://heartwarming-alpaca-329630.framer.app<path>` (open in Playwright) |
| Framer SSR HTML per route, with all its CSS (per breakpoint, hover variants) | `qa/framer/<path>.html` (`index.html` = home) |
| Computed style + box of every visible element | `qa/ref/<slug>-{1440,1000,390}.json` (slug: `home`, `about`, `work-supernova`, `blog-<slug>`) |
| Readable outline of a dump | `python3 qa/outline.py qa/ref/<slug>-1440.json ["<LayerName>"] [depth]` |
| Framer component source (minified ES modules) | `qa/framer-src/*.mjs`; which modules a route loads: `qa/framer/route-modules.txt`. Prettify one with `npx prettier --parser babel` into `/tmp` if needed. Grep `displayName` for components. Animation values (`whileHover`, `variants`, `transition`, `__framer__animate`, `__framer__styleAppearEffectEnabled`, `__framer__presenceInitial`, scroll `__framer__transformTargets`, `data-framer-appear-id` + appear JSON in the HTML) are there: port them exactly |
| Full-page reference shots (1440) | `qa/shots/<slug>-1440.jpg`; scrolled viewport frames: `node qa/frames.mjs <url> <w> qa/frames/<name>` |

## Verifying (required before you report done)

Dev server: `http://localhost:3400` (the lead runs it; if it is down, `npm run dev` in the background).

```bash
node qa/compare.mjs <path> "<LayerName>" 1440,1000,390   # one section, live left / ours right
node qa/compare.mjs <path> @page 1440,390                # whole page in 900px bands
node qa/frames.mjs http://localhost:3400<path> 1440 qa/frames/ours-<name>   # scroll animation frames
```

Look at the `qa/out/*-side.png` images with the Read tool. Iterate until boxes match and the images
are indistinguishable (same wraps, spacing, colours) at 1440, 1000 and 390. Check hover, menu and
scroll behaviour against the live page. `npm run typecheck` and `npm run lint` must pass for your files.

## Ownership rules (several builders work in parallel)

- Edit only the files your task names, plus new files under the folders it names. Never touch
  `layout.tsx`, `globals.css`, `fonts.css`, `tokens.css`, `presets.css`, `next.config.ts`,
  `package.json`, or another builder's files. Need a global change? Say so in your report.
- Do not commit. Do not start a second dev server on another port. The lead commits.
- Report: what you built, what still differs from Framer and why, any UI bugs you fixed.
