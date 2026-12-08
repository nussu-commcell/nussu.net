# nussu.net SEO ultra pass, 8 Dec 2026

Starting point: baseline of 6 Dec 2026 (219 pages, all checks green). Audit on 8 Dec: 219 of 219 pages crawled, one title
over 60 characters, nothing else.

## Shipped (PR #20, merged and checked live)

- Markdown copy of every page: `Accept: text/markdown` or add `.md` to the URL (`/about.md`, `/index.md`). Unknown paths
  return 404. `Vary: Accept`. `Link: rel="alternate"; type="text/markdown"` header on every page, and `rel="describedby"`
  to `/llms.txt` on the home page. Code: `nextjs/src/app/api/md/[[...slug]]/route.ts`, `src/proxy.ts`, `next.config.ts`.
- robots.txt now has `Content-Signal: search=yes, ai-input=yes, ai-train=no` (route handler, replaces `robots.ts`).
- `/committees/isr` title cut from 61 to 59 characters.
- IndexNow ping for the changed URLs, sitemap resubmitted in Search Console (219 URLs, 0 errors).

## Search Console, 28 days to 8 Dec

Home page 211 clicks, 2,629 impressions, position 9.2. Brand queries only ("nussu" 58 clicks at position 1.2). The new pages
have impressions but no clicks yet (Google read the sitemap on 6 Dec).

## Open items

- Bing Webmaster Tools: add the site by importing from Search Console (BingSiteAuth.xml is already live). Needs Andy.
- Request indexing in the Search Console UI for the key new pages (Andy).
- Agent scores (Ora, isitagentready, Lighthouse) not run: no scan API reachable from here. Run through Andy's Chrome.
- security.txt: needs a contact address Edward chooses.
- Sitemap has no per-page lastmod except blog posts (no honest edit dates for the other pages).
- Add nussu.net to SEO Desk and Site Audit job lists on Andy.
