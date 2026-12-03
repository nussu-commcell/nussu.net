# Brief: new SEO pages for nussu.net

Edward approved building the pages in `docs/research/content-plan.md` (sitemap tree in section 10, nav/footer
and linking in 11 and 12, entity data shape in 13). Copy is drafted in `docs/research/drafts/` (hubs) and
`drafts/clubs|halls|colleges|committees/` (entities); sourced facts per entity are in `docs/research/entities.json`.

## Build rules

- Use the kit in `src/components/ds/` (read `docs/DESIGN-SYSTEM.md` first; see `/ds-demo`). Every page renders
  in `<Page laptop current="/<parent>">`. Do not invent new visual patterns; if the kit lacks something, compose
  it from existing tokens, presets and motion values (`src/components/ds/motion.ts`). Never edit existing pages,
  shell files, globals or the kit: if the kit needs a change, say so in your report.
- Entity pages are generated from data: one typed array per hub in `src/content/<hub>.ts` (shape from
  content-plan section 13), with `generateStaticParams` and `dynamicParams = false` under `src/app/<hub>/[slug]/`.
- Copy: use the drafts, tightened where needed. Rules: no em or en dashes, no "however" / "unfortunately",
  headings are plain labels of one to three words, one H1 per page, no repeated H2s, sells or answers a
  student's question (no history essays beyond the History page).
- Facts: only render facts that have a source in `entities.json` / `nussu-facts.md`. Anything marked TODO or
  unknown is left out of the page, never shown as "TODO" and never guessed. Keep each entity's sources in the
  data (`sources: string[]`). Mark club and committee entries `verified: false` (their facts came from search
  excerpts); hubs and pages still render them.
- Hold (do not build): `/hostels`, the Videography & Photography Committee page, pages for the four Houses and
  Acacia College.
- Metadata on every page: unique `title` (`pageTitle("<Label>")` from `src/lib/site.ts`, under 60 chars),
  unique `description` (under 160 chars, with the page's primary keyword), `alternates.canonical`, Open Graph
  and Twitter with the OG image from `/og?title=<Title>&eyebrow=<Section>` (built by the SEO builder; until it
  exists, still set the URL). JSON-LD: `breadcrumbSchema` on every page, `faqSchema` where there is a FAQ,
  plus `Organization`/`CollegeOrUniversity` where it fits (helpers in `src/components/ds`).
- Internal links: breadcrumbs on every page, hub to every child, child to its siblings and related existing
  pages (`/work/<slug>` events, `/about`, `/freshman`, `/campus-life`, `/resources`) via `RelatedLinks`.
- Images: reuse photos already in `public/framer/` where they genuinely fit; otherwise no image (kit cards
  without photos show the blue mark tile). Never hotlink, never use photos of identifiable people for a body
  they are not from.

## Verify

`npm run typecheck`, `npm run lint` pass; each new route renders 200 at 390, 810, 1280 and 1440 with no
horizontal overflow (a small Playwright check is fine, one browser script at a time); one H1, no repeated H2,
H2s three words or fewer. Dev server: http://localhost:3400 (shared). Do not commit; do not edit
`src/app/sitemap.ts`, nav or footer files (the lead wires those). Report: routes built, word counts, facts left
out, kit changes you need.
