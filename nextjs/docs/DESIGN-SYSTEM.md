# NUSSU design system

Distilled from the live site (nussu.net, the Next.js rebuild that matches the Framer publish of 30 May 2026) so the
new SEO pages can be built in the same look. Every number below was read from `src/app/presets.css`, `tokens.css`,
the CSS modules and the computed styles of the live pages at 1440 and 390 (also 1000 for tablet).

- Reusable kit for new pages: `src/components/ds/` (section 11). Demo: `/ds-demo` (noindex, not in the sitemap).
- Screenshots: `docs/design-system/*.png`, named in section 10. Reshoot them with a Playwright script against `next start`
  (the dev server draws a round "N" badge in the corner).
- The site has one look: off-white ground, near-black type, one orange accent, one blue. No shadows, no gradients, no
  borders around cards. Everything moves with the same two curves (a 1s ease-out and a stiff spring).

## 1. Colour

All colours are Framer tokens, written in the CSS as `var(--token-<id>, <fallback>)` (see `src/app/tokens.css`). Use the
token with its real value as the fallback. The fallback `#c3db62` (lime) that appears in some old Framer rules is a
leftover; the token resolves to orange. Never use lime.

| Name | Hex | Token id | Where it is used |
|---|---|---|---|
| Ink | `#111` | `2e55662e-d6bf-4329-b432-3c735e37723b` | Body text, titles, section names; menu overlay ground; Page ground on desktop; the "light" button text; Linktree hover text |
| Ground | `#fafafa` | `2507b644-ca70-48b4-8a80-9e3124a5c985` | Page background, every section; text on dark (menu, footer, photo captions), on blue and on orange |
| Grey | `gray` (`#808080`) | `0afd1640-42dc-4cc1-b5d4-5e8497504d30` | Leads under titles, eyebrow line, dates, scroll label, burger hover, labels in the Work info row |
| Rule | `#303030` | `53bffd67-7f50-4dcf-acfc-b8c0ff38d33d` | The 33px scroll-cue line, post list rules, blog separator |
| Orange | `#ef7b00` | `7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5` | The accent. Footer ground, every hover, scroll-cue block, category chips, stat numbers, highlighted words in the scroll text, location tags, FAQ open state, post arrow |
| NUS blue | `#003d7c` | `344c1d07-4a95-4174-b644-c53d4db8840d` | Linktree pill, burger bars, YIH and Freshman buttons, Financial Aid colour wash |
| Charcoal | `#333` | `243b3610-49ae-46b4-a329-e84885c69dde` | Defined but only matched by raw values (resource card titles, holder names) |
| Link blue | `#094f7a` | `4974cc63-f4cc-4716-8755-590f15f8c490` | Rich text link preset (`p-1ngx86h`), FOP page |
| Link blue 75% | `#094f7abf` | `4fb2267f-a4e1-4db2-b2b1-4df9ab8bda4e` | Hover of the same link preset |
| Pink tints | `#ffe7eb`, `#ffdae0` | `b9c8ced6-...`, `cb372cfe-...` | FOP accordion only |

Raw values used without a token (copy them exactly when you need the same effect):

| Value | Use |
|---|---|
| `#525252` (`rgb(82,82,82)`) | The Home and About scroll text before it is highlighted; Prose blockquote in the kit |
| `#888` (token `1021654d-251a-4750-952b-de3f7005260e`, not in tokens.css) | Resource card text, position holder role |
| `#666` | Longer resource card text (Wellbeing cards) |
| `#333` | Resource card titles, position holder names |
| `#000` | President's Message box |
| `rgba(0,0,0,.4)` | Photo shade on card hover (Home, Campus Life). Work "Related" uses `rgba(34,34,34,.5)`, Freshman cards `rgba(0,0,0,.15)` at rest |
| `rgba(255,255,255,.2)` | The 60px arrow tile on cards |
| `#fff` | Embed row ground, Fin card round button |
| `#161819` | The dashed rule on the YIH page |
| `#09f` | Framer's default link colour on rich text blocks. Invisible in practice; do not use |

Contrast notes for new work: grey `#808080` on `#fafafa` is 3.8:1, fine for the 16px labels the site uses it for but not
for body copy. Use `#666` (5.5:1) for any grey sentence of body size, as the Wellbeing cards do. Orange on `#fafafa` is
2.7:1: use it for large type, hovers and shapes, not for small running text.

**On orange: white only (Edward, 4 Dec 2026).** Anything that sits on an orange surface (the closing CtaBanner, orange
chips and badges, tick and callout icons, the value panels, and every orange hover state: channel cards, link pills,
schedule rows, the Linktree pill, buttons) uses white text, white icons and white controls. Never ink, black or a dark
button on orange. Tokens: `--on-orange` in the blocks, the `dark` / `outlineDark` Button variants (a white pill with
orange text, and a white outline). Check any new orange surface against this before shipping.

## 2. Typography

### Fonts (`src/app/fonts.css`, self-hosted in `public/fonts`)

| Family | Weights loaded | Used for |
|---|---|---|
| Manrope | 400 500 600 700 800 | Everything: body, labels, headings, buttons |
| Frutiger Bold | one face (weight 400 is already bold) | Page titles only |
| Manrope Variable | variable | Heading on photo cards (`p-1pqa7l9`) |
| Inter | 400 500 600 700 900 | Location tag (`p-8hex9p`) |
| Space Grotesk | 500 | Sub text on the Financial Matters cards |
| Geist Mono | 500 | Uppercase button labels on Freshman and YIH ("MAIN SITE") |
| Plus Jakarta Sans, Fragment Mono, Satoshi | | Declared but unused on pages |

Body default: `font-family: "Manrope", "Manrope Placeholder", sans-serif`, antialiased.

### How presets work

Add the preset class (`.p-<id>`, same as Framer's `framer-styles-preset-<id>`) to a `<p>` or `<h*>`. `globals.css` turns the
preset's `--framer-*` variables into real styles. To change colour, alignment or size on one element, set the variable
inline, for example `style={{ "--framer-text-alignment": "center", "--framer-text-color": "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)" }}`.
Do not override from a CSS class: the preset defines the variable with selector `.p-x:not(.rich-text-wrapper)`
(specificity 0,2,0) and wins against a one-class rule. Properties other than the `--framer-*` ones (margin, display) can
be set from CSS normally.

The preset breakpoints are different from the layout ones: desktop >= 1440, tablet 810 to 1439, phone <= 809
(`p-8hex9p` also splits at 1279, `p-1pqa7l9` at 1199).

### Scale (size at desktop / tablet / phone)

| Role | Preset | Family | Size | Weight | Line height | Tracking | Colour | Used for |
|---|---|---|---|---|---|---|---|---|
| Page title | `p-1qmdvxg` | Frutiger Bold | 117 / 115 / 48 | 400 | 120% | 0 | Ink | The h1 of Campus Life, About, Resources, Freshman, centred |
| Article title | `p-1ny00ft` | Manrope | 64 / 51 / 36 | 400 | 130% | 0 | Ink | Blog post h1 |
| Hero statement | `p-1xrfsio` | Manrope | 64 / 49 / 42 | 600 | 1.1em | 0 | Ink | Freshman and YIH Reopening h1 |
| Statement | `p-1gat2ei` | Manrope | 48 / 38 / 28 | 500 | 140 / 140 / 130% | 0 | `#525252`, highlight orange | Home scroll text; kit h2 and CtaBand title |
| Item title | `p-4hdgv5` | Manrope | 28 / 25 / 22 | 400 | 140% | 0 | Ink | Post row title, Work title, YIH activity title, kit h3 |
| Subtitle | `p-fwu5ua` | Manrope | 22 / 19 / 15 | 400 | 1.5em | 0 | Ink | Freshman and YIH address and intro paragraph |
| Lead | `p-10y4s5p` | Manrope | 22 / 22 / 16 | 400 | 180% | 0 | Ground by default, Grey for intro leads | Line under the page title (max 550px), footer address and links, menu address, card titles over photos |
| Body | `p-j721g8` | Manrope | 20 / 20 / 16 | 400 | 180% | 0 | Ink | Work description, stats labels, YIH activity text, kit body |
| Eyebrow, meta | `p-1jkodg8` | Manrope | 16 / 16 / 16 | 500 | 180% | +0.04em | Grey | Eyebrow above the title, dates, category chips, copyright |
| Section name | `p-1hurup3` | Manrope | 16 / 16 / 16 | 500 | 120% | +0.05em | Ink | The label that opens every section, as typed ("Key Events") |
| Caption | `p-15cm5ks` | Manrope | 14 / 14 / 14 | 500 | 1.5em | 0 | Ink | Club and committee names |
| Micro | `p-u1f85d` | Manrope | 13 / 13 / 13 | 500 | 120% | +0.05em | Ink | Position holder email; kit breadcrumbs and card tag |
| Stat number | `p-19go1jj` | Manrope | 64 / 64 / 64 | 500 | 120% | 0 | Orange (hover Ink) | Numbers on About |
| FAQ question | `p-az4k0m` | Manrope | 26 / 21 / 17 | 500 | 1.25em | -1px | Ink, Orange open | Freshman accordion, `text-transform: capitalize` |
| Photo card heading | `p-1pqa7l9` | Manrope Variable | 44 / 35 / 26 | 400 | 1em | -0.02em | `#fff` | Financial Matters card titles |
| Location tag | `p-8hex9p` | Inter | 22 / 18 / 15 | 700 | 1.4em | -0.04em | Orange | YIH activity location |
| Ticker | `p-1se7wj` | Manrope | 480 / 380 / 240 | 700 | 140% | -0.04em | Ink (filtered to white) | "GET IN TOUCH" in the footer |

Sizes set outside presets (inline or in the CSS module), kept as they are on the site:

| Role | Spec | Where |
|---|---|---|
| Menu link | Manrope 500, 72 / 56 / 40px, line height 140% | `shell/nav/NavLinkItem.module.css` |
| Linktree pill | Manrope 700, 16px, line height 110% | `shell/Navigation.module.css` |
| Scroll label | Manrope 14px, +0.1em, 120%, grey, uppercase typed | intro components |
| Timeline row | Manrope 500, 26px, -0.7px, line height 39px; date in orange | Freshman |
| Resource card title | Manrope 600, 24px, -0.8px, 1.5em, `#333` | Resources |
| Resource card text | Manrope 500, 20px, -0.5px, 1.4em, `#888` (`#666` Wellbeing) | Resources |
| FAQ answer | Manrope 400, 19px, 1.65em, ink | `freshman/FaqItem.tsx` |
| Holder name / role | Manrope, name 24px (one 20px) line height 1.5, `#333`; role 500 20px -0.5px 1.4em `#888` | About |
| Date line / year chip | Manrope 26px, chip 18px 600 | YIH |
| Button label (YIH, Freshman) | Geist Mono 500, 13px, line height 150%, typed in capitals | Freshman, YIH |
| Fin card sub text | Space Grotesk 500, 18px, -0.02em (Manrope Medium when hovered) | Resources |

Link presets (rich text): `p-1ogo7qf` ink, no underline, hover orange, `transition: color .2s cubic-bezier(.12,.23,.5,1)`;
`p-1ngx86h` blue `#094f7a`, hover underline. `p-1n43va0` is the inline code style (Fragment Mono, grey wash).
Unused presets: `p-mmveeq`, `p-1rx0i7s`, `p-18beo3f`, `p-zzz3g4`.

Rules of use on the site: titles are one to three plain words; section names too; one h1 per page; the eyebrow is a
single short line; body copy never goes below 16px.

## 3. Layout, spacing and breakpoints

Breakpoints (Framer, desktop first): desktop >= 1440, laptop 1280 to 1439.98, tablet 810 to 1279.98, phone <= 809.98.
Write them as `@media (max-width: 1439.98px)`, `(max-width: 1279.98px)` and `(max-width: 809.98px)`.

Two kinds of page:

- **Four breakpoints** (Home, About, YIH Reopening): content stays 1208px from 1280 up, 730px on tablets. Pass `laptop` to `<Page>`.
- **Three breakpoints** (Campus Life, Resources, Freshman, Work, Blog, 404): the tablet layout runs up to 1439, so a 1366px laptop shows a 730px column.

**New pages use the four-breakpoint rules** (`<Page laptop>`), which is what the kit's `Section` assumes.

| Rule | Value |
|---|---|
| Content width | 1208px (>= 1280), 730px (810 to 1279), 90% (<= 809). About uses 84%, its stats block 80% on phones |
| Side margin at 1440 | 116px |
| Prose / Work text box | 900px max |
| Section top padding | 150px (75px on phones). Sections carry space on top only; the last one adds 150px (75px) below. About stats: 240px. New pages (`components/blocks`): one rhythm, 128px between the visible edges of consecutive sections (104px tablet, 72px phone), hero, facts, callouts, FAQ, sources, related and the closing band included; `Block` has no per-section override |
| Section Name row | padding 20px 0, full width |
| Gap Section Name to content | 24px (Section Wrapper) |
| Menu Trigger | a 40px strip of ground colour that ends every body and hides the top of the sticky footer |
| Project grid | Home 3 columns, Campus Life 2 columns, gap 40px (24px tablet, 12px Home phone, 24px Campus Life phone), card height 448px (240px tablet and phone) |
| Club grid | `repeat(auto-fill, minmax(200px, 1fr))`, gap 22px, square images 224px |
| Position holders grid | 4 columns (3 on tablet, 1 on phone), gap 32px, photo 350px tall (400px phone) |
| Event highlights | rows of photos, gap 20px (12px phone), radius 6px |
| Info row (Work) | gap 50px, padding 50px 0 30px; phone 2 columns, gap 24px |
| Work gallery | photos 648px tall (440 tablet, 240 phone), gap 40 (24) |
| Related cards (Work) | 3 across, 280px tall (160 tablet, 240 phone stacked), gap 40 (24) |
| Page intro | `height: 100vh`, content centred; title block 1208px (730, 90%); lead max 550px; scroll cue 50px from the bottom (75px phone) |
| Blog intro | body padding-top 150px, intro padding 50px 0 80px |
| Navigation | fixed, padding 40px 0 20px, bar 50px tall, max 1208px (730 on tablet, 90% phone). Logo 126x35. Linktree pill hidden on phones until the menu opens. Work and Blog use the compact variant (40px 0 0) |
| Footer | sticky orange band, padding 80px 0 330px (72px top on tablets, 64px 0 40px on phones), inner 1208px (84% laptop, 730px tablet, 90% phone). Volumet-style: a brand column on the left (320px; 210px tablet) with the NUSSU wordmark in white (the nav PNG through `filter: brightness(0) invert(1)`; its letters are transparent so the orange shows through), the address (`p-10y4s5p`), the four social icons and the Student welfare / Student life underline links; the sitemap on the right in 3 columns (two rows: Home, About, Campus Life / Resources, Freshman), section name as the underline link with no rule above it, pages as 16px links (15px tablet) whose underline grows in on hover. Phones stack the brand column above a 2-column sitemap. Then the copyright with Privacy and Accessibility in 13px at the very bottom. "GET IN TOUCH" ticker fills the bottom padding. Height comes from the content; `footer/StickyRoot` pins it with `bottom: min(0px, 100vh - height)` so a footer taller than the window is still seen in full. The page body (z-index 3) scrolls over it |

The Page frame (`shell/Page.tsx`): Navigation (fixed), `<main>` (z-index 3, ground colour), then the sticky Footer (z-index 1).
Nothing inside may create a stacking context above `main`. Props: `laptop`, `nav` ("default" | "compact" | "home"),
`current` (menu entry in orange; pass the parent page for a new page), `trigger`, `menu`, `reveal`.

## 4. Radii, borders, shadows

| Radius | Used for |
|---|---|
| 4px | Project photos (Home, Campus Life, Work gallery and related), embeds, chips, arrow tile, cards in the kit |
| 6px | Event highlight photos |
| 9px | YIH year chip |
| 12px | Resource icon tiles, Fin cards, committee slide images (12 or 14px) |
| 20px | Resource card images, FAQ row background |
| 50px / 71px | Pills: Linktree (50), YIH and Freshman buttons (71) |
| 10px | Burger bars |

Borders and rules: 1px `#303030` between post rows and under the blog "More recent stories" label; 2px grey line and 2px dashed
`#161819` on YIH; 1px outline on the Tele button and the year chip. There are no card borders and **no shadows at all**.

## 5. Imagery

- Photos are real campus photos, always `object-fit: cover`, with `object-position` tuned per image (`right center`, `43.4% 50.3%`).
- Files live in `public/framer/<name>` (max 2048px). Plain `<img>`, with `loading="lazy"` below the fold, `decoding="async"`.
  The first Work gallery photo is eager.
- Aspect ratios in use: project card 584x448 or 376x448, highlights about 1:1 (0.997), president portrait 30% wide, group photo
  1.936:1, slideshow card 400x450, clubs 1:1, YIH photo 16:9, YIH hero 499x534.
- Photos get a flat colour shade, not a gradient: `rgba(0,0,0,.15)` at rest on Fin cards, `.4` on hover on project cards.
- Logos: the NUSSU logo is `public/framer/qupX9Wo64wAOHY9aGIlwZ1Zp5kU.png` (742x205, shown at 126px wide).
- Existing alt text is Framer's placeholder wording ("example", "abstract shape"). New pages need real descriptions.
- With no photo, the kit shows a flat NUS blue tile with the short name in Frutiger Bold. The existing site has no such tile.

## 6. Motion

All motion uses `motion` (`motion/react`) or CSS, with values lifted from the Framer source. Everything is "once": it plays the first
time the block is on screen. Values live in one place for the kit: `src/components/ds/motion.ts`.

### Appear effects

| Effect | Start | Curve | Trigger | Where |
|---|---|---|---|---|
| Default rise | opacity 0, y +40px, perspective 1200 | tween 1s, ease `[0.4, 0, 0, 1]` | as soon as any part is visible | Nearly every block: intros, section names, cards (`shell/Reveal`, `home/Reveal`, `campus-life/Appear`, `about/Appear`, `resources/Reveal`) |
| Page load | opacity 0, y +40px | same tween | on load | Navigation bar (not on Home) |
| Group | opacity 0, y +50px | spring damping 40, stiffness 200, mass 1 | half visible | Event Highlights photo rows (`campus-life/Appear`) |
| Info | opacity 0, y +20px | spring damping 40, stiffness 400, mass 1, delay 0.2s | half visible | Work info row and gallery (gallery starts at opacity 0.001) |
| Fade | opacity 0, y 0 | spring bounce 0.2, duration 0.4 | half visible | About section containers (clubs, holders, bodies) |
| List | opacity 0, y +80px | spring damping 40, stiffness 150 | half visible | YIH activity list |
| Tag | opacity 0.001, y +80px | same 150/40 spring | on load | YIH location tag |
| Menu overlay | opacity 0, y +40px | tween 0.5s, ease `[0.4, 0, 0, 1]` | on open and close | `shell/nav/MenuOverlay.tsx` |

The trigger test (Framer): the block is "in view" when visible height divided by `min(block height, viewport height)` reaches the
threshold; a zero-height block counts as soon as it touches the viewport.

### The UI spring

Hover, press, accordion and counters use `{ type: "spring", stiffness: 500, damping: 60, mass: 1 }`. As CSS easing it is the
25-point `linear(0, 0.0981, 0.2624, ... 0.996, 1)` string (exported as `CSS_SPRING`), run over 0.6s for small things and 0.7s for
the project card.

| Pattern | What moves |
|---|---|
| Project card (Home, Campus Life, Work related) | Picture grows from 100% x 100% to 109% x 110% at left -4.46429%, top -5.02137%; shade `rgba(0,0,0,.4)` (Work: `rgba(34,34,34,.5)`) fades in; the 60px arrow tile goes from opacity 0 and -135deg to opacity 1 and 0deg and from `right 94px, top 52%` to `right 25px, top 50%`; the title fades in. On phones the title is always visible and hover only shows the arrow |
| Navigation Link (footer, "View All Projects") | 1px underline shrinks from full width to 2px and fades to 0 |
| Menu link | label slides right (padding-left 0 to 50px) and turns orange; a 30px orange rule draws in the space. The section shown in the panel keeps the slide and the rule |
| Menu panel row | rows rise 16px one after another (UI spring, 0.035s apart); on hover the title and description slide 16px, the title turns orange and an orange arrow comes in |
| Menu fold (tablet, phone) | height opens on the UI spring; the chevron turns 180deg and goes orange |
| Linktree pill | background blue to orange, text to ink |
| Burger | bars reshape on hover (grey), cross into an X when open |
| Stat number | colour orange to `#111` and the gap to its label 16px to 0 |
| Post row (Resources) | date padding-left +70px, title +30px and orange (0.06s delay), arrow fades in |
| FAQ row | chevron turns 180deg, question and chevron go orange (also on hover), row grows by layout spring; answer fades in over 0.3s `[0.44, 0, 0.56, 1]` |
| Financial Matters cards | hovered card grows to 60% width, the other shrinks; colour wash fades in; press scales to 0.9 (spring bounce 0.25, 0.45s) |
| "Main Site" button (YIH, Freshman) | brightness 0.6 over 0.4s `cubic-bezier(0.2, 0.9, 0.3, 1)`; label turns `rgb(150,150,150)` |
| Text links | colour change over 0.2s `cubic-bezier(.12,.23,.5,1)` |

All hover rules are wrapped in `@media (hover: hover)` so touch screens never stick on a hover state.

### Loops, tickers, scroll

| Pattern | Spec |
|---|---|
| Scroll cue | 2px grey (`#303030`) line 34px tall, 14px orange block runs 20px down and back, 1s linear, infinite mirror. Label "SCROLL" 14px, +0.1em, grey, centred, 10px below |
| Home hero ticker | Photo strip rotated -30deg, 140% wide (200% on phones), 500px tall, 40px per second, left; each slot cycles 3 photos every 2s with an instant swap; title uses `mix-blend-mode: difference` |
| Footer ticker | "GET  IN  TOUCH  " in 480 / 380 / 240px type, white via `filter: brightness(0) invert(1)`, 100px per second, left, gap 10px; paused off screen and when reduced motion is on; none on phones |
| Committees slideshow | one slide at a time, 400px wide, gap 36px, autoplay every 1.9s, spring 200/40, draggable, 4 looped copies, neighbours visible |
| Sticky intro and footer reveal | Home and About intros are `position: sticky; top: 0` so later sections scroll over them; the footer is sticky at the bottom and revealed by the body scrolling away (`reveal={false}` on YIH) |
| Scroll text (Home) | 48px statement, sticky at top 280px (140 tablet, none on phone). Three 80px invisible markers 400px apart; when a marker passes half the viewport (`0.5 * innerHeight + 1`) the orange highlight moves to the next clause. The last clause turns the second paragraph white |
| Scroll text and images (About) | sticky at top 120px; markers decide the variant at the middle of the viewport; the picture cross-fades with the UI spring; one sentence is orange at a time |

With reduced motion the kit's `Appear` and `FaqList` keep the fade and drop the movement (`MotionConfig reducedMotion="user"`).

## 7. Section pattern catalogue

Code paths are under `src/components/`. "Kit" names the component to use on a new page.

| # | Pattern | Looks like | Code | Screenshot | Kit |
|---|---|---|---|---|---|
| 1 | Page frame | Fixed nav, `main`, sticky orange footer | `shell/Page.tsx`, `Navigation.tsx`, `Footer.tsx` | `page-intro-1440.png`, `footer-1440.png` | `<Page laptop>` |
| 2 | Navigation and menu | Logo, burger, Linktree pill; overlay on #111 with 72px links, address, feedback link. Desktop with a mouse: hovering or focusing a section shows its pages (title and grey description) in a panel column beside the links, no rules, spread over the full height of the link list (first title on the cap line of "Home", last description on the baseline of "YIH Reopening"). Tablets, phones and touch: a chevron folds each section's pages open under it | `shell/Navigation.tsx`, `shell/nav/MenuOverlay.tsx` | `menu-overlay-1440.png`, `menu-overlay-390.png` | in `Page` |
| 3 | Page intro (hero) | Full height, eyebrow, 117px Frutiger title, grey lead, scroll cue | `campus-life/Intro.tsx`, `about/Intro.tsx`, `resources/ResourcesBody.tsx` | `page-intro-1440.png`, `page-intro-390.png` | `PageIntro` |
| 4 | Home hero | Rotated photo ticker behind a difference-blend headline | `home/Intro.tsx`, `home/Ticker.tsx` | `home-hero-1440.png`, `home-hero-390.png` | not generalised |
| 5 | Article intro | Date, 64px title, orange chip | `blog/BlogPostView.tsx` | `blog-intro-1440.png` | `PageIntro variant="article"` |
| 6 | Section name | 16px label, 20px above and below | `campus-life/Body.tsx` | `section-name-cards-1440.png`, `section-name-cards-390.png` | `SectionName`, `Section name` |
| 7 | Project card | Photo with hover zoom, shade, arrow, title | `campus-life/ProjectItem.tsx`, `home/KeyEvents.tsx`, `work/ProjectCard.tsx` | `section-name-cards-1440.png`, `home-key-events-1440.png`, `project-card-hover-1440.png`, `work-related-1440.png` | `EntityCard` |
| 8 | Event highlights | Rows of rounded photos that rise as a group | `campus-life/Body.tsx` | `event-highlights-1440.png` | none |
| 9 | Post row | Date, title, orange category chip, 1px rule; hover slides and shows an arrow | `resources/PostRow.tsx` | `resources-posts-1440.png` | `RelatedLinks` rows |
| 10 | Prev / next posts | Two posts side by side under a rule | `blog/BlogPostView.tsx` | `blog-recent-1440.png` | none |
| 11 | Resource card | 3-up image (radius 20), title 24px, grey text | `resources/ResourcesBody.tsx` | `resources-academic-1440.png`, `resources-wellbeing-1440.png` | caption style in `EntityCard` |
| 12 | Service logos | Logo links in two rows | `resources/ResourcesBody.tsx` | `resources-links-1440.png` | none |
| 13 | Photo cards that expand | Two cards, hover grows one to 60% | `resources/FinCards.tsx` | `resources-fincards-1440.png` | none |
| 14 | Stats | Four orange numbers, three words, vision and mission columns | `about/Stats.tsx` | `about-stats-1440.png` | none |
| 15 | Two columns, image and text | Black box, portrait left, text right | `about/PresidentMessage.tsx` | `about-president-1440.png` | none |
| 16 | Holder cards | 4-up photo, name, role, email | `about/PositionHolders.tsx` | `about-holders-1440.png` | `EntityCard` for similar lists |
| 17 | Image grid | Square club images with a 14px caption | `about/Clubs.tsx` | `about-clubs-1440.png` | `CardGrid` |
| 18 | Carousel | Autoplay, draggable committee slides | `about/Slideshow.tsx`, `Committees.tsx` | `about-committees-1440.png` | none |
| 19 | Full-width image | Group photo or chart under a section name | `about/Bodies.tsx` | `about-org-1440.png` | none |
| 20 | Scroll-coloured text | Big statement whose highlight moves as you scroll | `home/Info.tsx`, `about/ScrollText.tsx` | `scroll-text-1-1440.png`, `scroll-text-3-1440.png`, `about-scroll-text-1440.png` | none |
| 21 | Hero statement | 64px semibold title, 22px subtitle, two pill buttons, large image | `freshman/FreshmanBody.tsx`, `yih/Stories.tsx` | `freshman-hero-1440.png`, `yih-hero-1440.png` | `PageIntro`, `Button` |
| 22 | Timeline rows | Event left in ink, dates right in orange | `freshman/FreshmanBody.tsx` | `freshman-timeline-1440.png` | `InfoList` for short sets |
| 23 | Accordion / FAQ | 26px questions, chevron, no dividers | `freshman/FaqItem.tsx` | `freshman-faq-1440.png`, `freshman-faq-open-1440.png` | `FaqList` |
| 24 | Activity list | Item title, orange location tag, body text, 60px gaps | `yih/Stories.tsx`, `yih/Location.tsx` | `yih-activities-1440.png` | `Prose` |
| 25 | Work page | Title, description, info row, gallery, related, "View All Projects" | `work/WorkDetail.tsx` | `work-content-1440.png`, `work-content-390.png`, `work-related-1440.png` | `Prose`, `InfoList`, `CardGrid` |
| 26 | Buttons and links | Blue pill (orange on hover), outline pill, underline link | `shell/Navigation.tsx`, `yih/Yih.module.css`, `shell/footer/UnderlineLink.tsx`, `work/NavLink.tsx` | `page-intro-1440.png`, `yih-hero-1440.png` | `Button` |
| 27 | Social embeds | Three Instagram posts in a white row | `home/FollowUs.tsx` | `follow-us-1440.png`, `follow-us-390.png` | none |
| 28 | Footer | Orange band, address, icons, text links, sitemap of every page, copyright and small legal links, ticker | `shell/Footer.tsx` | `footer-1440.png`, `footer-390.png` | in `Page` |

## 8. Component recipes

**Primary button (Linktree pill).** Blue `#003d7c`, text `#fafafa` Manrope 700 16px, padding 16px 32px, radius 50px. Hover: background
orange, text `#111`, 0.6s UI spring easing. Kit `Button`: variants `solid`, `outline`, `light` (for dark panels) and `outlineLight`.

**Underline link.** Label in `p-10y4s5p`, 1px underline in the text colour under it. Hover: underline fades and shrinks to 2px.

**Chip.** Orange `#ef7b00`, radius 4px, padding 4px 16px, label `p-1jkodg8` (ink on Blog, ground on Resources).

**Dark panel.** `#111` with 4px radius and ground-coloured type is the menu overlay's look; the kit's `CtaBand` uses it.

**Cards are the link (Edward, 4 Dec 2026).** A clickable card has no "Read more", "Open folder", "Find out more" or
handle-and-arrow line under its text. The whole card is the link; it shows that on hover (the picture zooms, the title
turns orange and an arrow appears: on the picture for photo cards, in the card's corner for feature cards). Do not add a
blue text link under a card's text again. Tags that only repeat the section or page title ("NUSSU unit" in Units,
"Hall of residence" in Halls) are not used either.

## 9. What the site does not have

No shadows, gradients, cards with borders, icons beyond the arrows and chevron (Phosphor `ArrowRight`, `ArrowUpRight`, Feather
`chevron-down`), emoji outside YIH copy, tables, blockquotes or lists. The kit adds quiet versions of the last three for long
guides (`Prose`), built from the site's own type and the orange accent.

## 10. Screenshots

All in `docs/design-system/`, 1440 wide unless the name ends in `-390`:
`page-intro`, `home-hero`, `section-name-cards`, `home-key-events`, `project-card-hover`, `event-highlights`, `follow-us`,
`footer`, `menu-overlay`, `scroll-text-1`, `scroll-text-3`, `work-content`, `work-related`, `blog-intro`, `blog-recent`,
`resources-links`, `resources-posts`, `resources-fincards`, `resources-academic`, `resources-wellbeing`, `about-stats`,
`about-holders`, `about-president`, `about-committees`, `about-clubs`, `about-org`, `about-scroll-text`, `freshman-hero`,
`freshman-timeline`, `freshman-faq`, `freshman-faq-open`, `yih-hero`, `yih-activities`, and the kit demo at four widths:
`ds-demo-1440.png`, `ds-demo-1280.png`, `ds-demo-810.png`, `ds-demo-390.png`.

## 11. The kit (`src/components/ds/`)

Import from `@/components/ds`. Server components unless noted; the motion ones are client components internally.

```tsx
import { Page } from "@/components/shell/Page";
import { PageIntro, Breadcrumbs, Section, Prose, InfoList, CardGrid, EntityCard, FaqList, RelatedLinks, CtaBand } from "@/components/ds";

export default function Guide() {
  return (
    <Page laptop current="/campus-life">
      <PageIntro eyebrow="Guide" title="Clubs" lead="..." breadcrumbs={<Breadcrumbs items={[...]} />} />
      <Section name="Constituent clubs"><CardGrid>{/* EntityCard x N */}</CardGrid></Section>
      <Section name="Questions"><FaqList items={faq} /></Section>
      <RelatedLinks links={[...]} />
      <CtaBand title="..." primary={{ label: "...", href: "..." }} />
    </Page>
  );
}
```

| Component | Props |
|---|---|
| `PageIntro` | `title` (h1), `eyebrow?`, `lead?`, `variant?: "hero" \| "article"`, `scroll?` (hero cue, default true), `badge?` (article chip), `breadcrumbs?` (a `<Breadcrumbs/>`), `actions?` (buttons) |
| `Section` | `children`, `name?` (adds a SectionName and labels the section), `id?`, `top?: "default" \| "none"`, `bottom?: "default" \| "none"`, `width?: "content" \| "narrow" \| "full"`, `gap?` (24) |
| `SectionName` | `children`, `id?`, `color?`, `as?: "h2" \| "h3"`, `appear?` |
| `Prose` | `children` (h2, h3, h4, p, ul, ol, a, strong, blockquote, table, hr), `appear?` |
| `CardGrid` | `children`, `columns?: 2 \| 3 \| 4` (tablet 2, phone 1) |
| `EntityCard` | `href`, `title`, `text?`, `image?: { src, alt, position? }`, `mark?` (blue tile text when no image), `tag?`, `level?: 2 \| 3 \| 4` |
| `InfoList` | `items: { label, value }[]`, `columns?: 2 \| 3 \| 4` |
| `FaqList` | `items: { q, a, text? }[]`, `capitalize?` (true), `openFirst?` |
| `CtaBand` | `title`, `primary: { label, href }`, `secondary?`, `eyebrow?`, `text?`, `bottom?` |
| `Breadcrumbs` | `items: { label, href? }[]` (last item is the current page) |
| `RelatedLinks` | `links: { label, href, text? }[]`, `title?` ("Related guides"), `top?`, `bottom?` |
| `Button` | `href`, `children`, `variant?: "solid" \| "outline" \| "light" \| "outlineLight"`, `arrow?` |
| `Appear` | `effect?: "up" \| "group" \| "info" \| "fade"`, `as?`, `className?`, `style?` |
| `JsonLd`, `breadcrumbSchema(items, path)`, `faqSchema(items)` | schema.org markup for the same data the visible components use |
| `motion.ts` | `TWEEN`, `SPRING_UI`, `SPRING_SOFT`, `SPRING_INFO`, `SPRING_FADE`, `FADE`, `EASE_OUT`, `CSS_SPRING`, `APPEAR_EFFECTS` |

Rules for new pages:

1. Wrap in `<Page laptop current="/<parent>">`; never add navigation or footer yourself.
2. One `PageIntro` per page, first child. Titles and section names are one to three plain words. No slogans, no "eyebrow that repeats the title".
3. Sections carry space on top. The last section before the footer needs `bottom="default"`, or end with `CtaBand` (it adds it).
4. Every page ships the social preview tags and a 1200x630 image (see the global rule), `alternates.canonical`, a title under 60 and a description under 160 characters.
5. Add `JsonLd` with `breadcrumbSchema` (and `faqSchema` when the page has a FAQ). The FAQ text shown and the schema text must match.
6. `FaqList` keeps every answer in the HTML (height 0 and `inert` when closed). The existing Freshman FAQ unmounts closed answers, which hides them from search engines.
7. Use the kit's CSS values, not the Framer class ids found in Resources and Freshman modules.

Deliberate differences from the existing pages: the kit honours reduced motion; the FAQ answer has no 200px minimum height (Framer
forces it); breadcrumbs, `Prose`, `InfoList` as a description list, `RelatedLinks`, `CtaBand` and the blue "mark" tile are new
patterns composed from existing tokens; card titles stay visible without hover (touch screens and search engines).

## 12. What could not be generalised

- **Home hero.** The photo ticker, the -30deg strip and the `mix-blend-mode: difference` headline inside an SVG `foreignObject`
  are specific to that page. Frutiger text there is sized through `--span-size`.
- **Freshman Lanyard.** A react-three physics scene; not a pattern.
- **Scroll-driven text.** Home and About each use their own sentinels and variant switching. They could become one component, but
  the markers sit in the page flow, so each page has to place them.
- **Resources and Freshman CSS.** Ported straight from Framer with hashed class ids (`framer-1jf5nbk`) and 60KB of copied rules. Not a
  usable base; the numbers were read from the computed styles instead. The Fin cards use layout projection (60% / 40%).
- **Three appear helpers.** `shell/Reveal`, `home/Reveal`, `campus-life/Appear`, `about/Appear`, `work/Appear`, `resources/Reveal` do the
  same job with slightly different triggers. The kit has one `Appear`; the old ones stay because the existing pages must not change.
- **Framer leftovers.** The Work "RELATED PROJECTS" label is `#fafafa` on `#fafafa` (invisible). Work menu links to the template seller.
  `p-10y4s5p` phone size is restated in `Work.module.css` because Work's CSS order made the preset lose (verified fine on the kit page).
- **Rich text presets.** `.p-x.rich-text-wrapper h1` rules only define variables; `globals.css` converts them only on elements that carry the
  preset class. Raw `h2`, `ul` or `blockquote` get no style, so `Prose` repeats the preset values in its own CSS.
- **Footer eyebrow.** Existing intros read "SINCE", an em dash, "Y:1949". That string is brand copy in the existing components; `PageIntro` takes the eyebrow
  as a prop and never writes the dash.
- **`/fop`** is a standalone page with its own header and accordion (pink tints, `fop.css`); it is outside this system.
- **Header overlap.** The fixed navigation has no background, so long pages show the logo over the text while scrolling. That is how the site behaves.
