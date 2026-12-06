# Using the weekly emails on nussu.net

Date: 3 Dec 2026. Inputs: `broadcasts/*.html` (151 issues), `broadcasts.json`, `broadcast-blog-map.csv`, `nussu-activity.md`.
Docs only. Nothing in `src` or `public` changed.

## 0. What the data is

- 151 issues, 1 Jan 2024 to 23 Nov 2026: 53 in 2024, 50 in 2025, 48 in 2026. 840 items, 619 unique (the same recruitment or event post often repeats for
  two to four weeks).
- Only 156 items (123 unique) come from NUSSU's own bodies. The weekly digest is mostly other groups' notices, sent through NUSSU's publicity form. That is
  useful for the site (it is the best calendar of NUS student life) but it means a blog post is not "a NUSSU post". The blog must say whose each item is.
- Item types: recruitment 270, club events 231, partner or NUS events 231, committee initiatives 75, NUSSU events 23, welfare 8, notices 2.
- Parsing: three email templates, handled by one script. The `type` and `organiser_kind` fields are rule-based from the organiser line and keywords, so
  expect a few wrong labels (for example a recruitment post that is really an event). A human pass on the 156 NUSSU items is a one-hour job.
  Summaries in `broadcasts.json` are trimmed extracts of the item text (emoji, handles and links removed), not rewritten prose. The full cleaned text is in the
  `text` field for the blog.

## 1. Every broadcast as a /blog post

### Why

Today the 8 posts on `/blog/*` are iframes of the original email. Google sees no text on them, they have emoji titles, and seven of the eight display wrong dates (for
example the post dated 8 Jul 2024 embeds the issue of `170325`, which is 17 Mar 2025). The original issues hold text, dates, venues, sign-up links and the NUSSU
bodies' announcements. Turning them into articles gives the site 151 real pages of dated, specific student-life content, which also feeds the `/events` and
`/clubs/*` pages.

### Slugs and titles

- Keep the 8 existing slugs unchanged (they are indexed). Correct their dates from the file code in the embed URL:
  `110325` is 11 Mar 2025, `170325` is 17 Mar 2025, `030325` is 3 Mar 2025, `240225` is 24 Feb 2025, `170225` is 17 Feb 2025, `100225` is 10 Feb 2025, `030225` is 3 Feb 2025,
  `270125` is 27 Jan 2025. Drop the emoji from the title and the H1, keep the slug.
- All other 143 issues: slug `this-week-<yyyy-mm-dd>` or, when the issue has a week label, `this-week-<yyyy-mm-dd>-<label>` (for example
  `this-week-2024-01-01-vacation-week-4`, `this-week-2026-11-23-exam-week-1`). 91 issues carry a week label, 60 do not. Slugs are unique across all 151.
- Title: `NUS This Week: <Week label>, <D Mon YYYY>`, or `NUS This Week, <D Mon YYYY>` when there is no label. Longest is 44 characters.
  Meta description: the first three item titles, under 160 characters.
- The full list is in `broadcast-blog-map.csv` (code, date, label, original subject, proposed title, proposed slug, item counts, index recommendation, original URL).
- Do not 301 or rename anything for the existing 8. Add a `legacy` field with the original email URL for each post.

### Page layout (article, like the Fruition blog)

One reading column. H1 is the title. Under it the date, the week label and "Source: This Week with NUSSU" with the original link.

Sections, each H2 three words or fewer, shown only when non-empty and in this order:

1. `From NUSSU` (items from NUSSU bodies: events, committee initiatives, welfare)
2. `Recruitment` (open roles, with the deadline in bold)
3. `Clubs and halls` (constituent clubs, halls, colleges)
4. `Student groups` (other societies and interest groups)
5. `NUS events` (NUS offices, faculties, partners)

Each item is an H3 with its title, then one line "Organiser, date, venue", then the text, then a link block (Sign up, More information). A "Closed" badge appears
when the deadline has passed, computed from the item's date. Links to our own pages sit under the item when it belongs to an entity: `/committees/bizcom`,
`/clubs/community-service`, `/halls/king-edward-vii`, `/work/rag-flag`, and so on. A footer block links the previous and next issue and `/events`.

### Rules and risks

1. **Privacy.** Many items list students' Telegram handles and some a club Gmail. Do not publish personal handles. Keep club and project handles and organisation
   emails. A script step removes `t.me/<person>` links whose handle is not an organisation account.
2. **Duplicate text.** 840 items for 619 unique. Show the full text only on an item's first appearance. On later issues show the title, the organiser and "Repeated
   from <date>" with a link to the first post. This avoids repeating the same paragraph across 2 to 4 pages.
3. **Index policy.** 131 of the 151 issues add two or more new items or a new NUSSU item, so index them. 20 issues are mostly repeats: publish them with
   `noindex, follow` and leave them out of the sitemap. Mark each in the CSV (`index_rec`).
4. **Expired content.** Old recruitment and sign-up posts stay as archive, with the Closed badge and no CTA button. Do not delete them: they are the record
   `nussu-activity.md` cites.
5. **Rights.** The emails are NUSSU's own, but items are written by other groups. Credit the organiser on each item and link to its sign-up page. Add a
   one-line takedown contact in the footer.
6. **Do not invent.** Summaries and headings come from the text. Where a venue or date is missing, leave it out.

### Data and build

- `src/content/broadcasts.ts` generated from `docs/research/broadcasts.json` by a script (`scripts/import-broadcasts.mjs`, run by hand, output committed). Shape:

```ts
export type BroadcastItem = {
  title: string;
  type: "NUSSU event" | "committee initiative" | "club event" | "partner or NUS event" | "recruitment" | "welfare" | "notice";
  organiser: string;               // as printed
  organiserKind: "NUSSU body" | "constituent club" | "hall or college" | "student society" | "NUS office" | "external";
  entity?: { hub: "committees" | "clubs" | "halls" | "colleges"; slug: string };  // link target
  dates: string[]; venue?: string;
  text: string;                    // cleaned, no personal handles
  links: { label: string; url: string }[];
  firstSeen?: string;              // issue code of first appearance, set on repeats
};
export type Broadcast = { code: string; date: string; label?: string; title: string; slug: string; legacyUrl: string;
  index: boolean; items: BroadcastItem[] };
```

- `src/app/blog/[slug]/page.tsx` already exists for the current posts. Extend `BlogPost` with `type: "broadcast"` and render sections instead of the iframe. Keep the
  8 slugs. The blog index lists newest first, with a year filter and a search box limited to titles.
- JSON-LD: `BlogPosting` (headline, datePublished, author NUSSU, publisher NUSSU, mainEntityOfPage) and `BreadcrumbList`. Add `Event` only for items with a clear
  date, start time and venue (the NUSSU events and a few partner events), never for recruitment.
- Social preview: one 1200x630 JPEG per post from a template (title, date, week label), under 300 KB, per the social-preview rule.
- The sitemap picks up `index: true` posts, with `lastmod` the issue date.

## 2. Enrich the existing and planned pages

All content below is already extracted with sources in `nussu-activity.md` and, for entity pages, in `entities.json` (`activity` field, 18 entries) and the regenerated
drafts under `drafts/` (a "Recent activity" section with the issue date on each line).

| Page | Add | Source in emails |
|---|---|---|
| `/work/rag-flag` | Timeline: Flag days 26 Jul and 2 Aug 2025, finale 8 Aug 2025 (11am to 6pm, UTown); 2026 OC recruitment, first External Flag Carnival at 111 Somerset (3 to 4 Jul 2026), finale 8 Aug 2026 (2pm to 6pm, Town Green). "Run by" box: Student Life | 210725, 040825, 190126, 290626, 060826 |
| `/work/union-camp` | History: Elementa (12 to 15 Jul 2024), Fortuna (11 to 13 Jul 2025), 2026 sign-ups, OC recruitment in phases, Instagram @nusunioncamp | 170624, 130125, 170225, 240325, 210525, 080626 |
| `/work/supernova` | 2026 auditions (video by 20 Mar) and show (14 Aug 2026, Town Green, 5:15 to 10:30pm). "Run by": Special Projects (Student Life) with the Cultural Activities Club | 160326, 060826 |
| `/work/student-life-fair` | Fix the dates (the page contradicts itself). 2026: 12 to 13 Aug, Town Plaza and Stephen Riady Centre, 160+ groups, 10am to 6pm | 060826 |
| `/work/exam-welfare-pack` | The Nov 2024 EWP event with BizCom exam promo codes; Apr and May 2025 exam perks. No other dates available | 191124, 070525 |
| `/work/freshman-welfare-gift` | Nothing in the emails. Keep placeholder date off the page until NUSSU confirms | none |
| `/events` hub | Year archives (below), "This week" block from the newest issue, a calendar of NUSSU events with date, venue and organiser | all |
| `/committees/*` | Each page's "Recent activity" (done in drafts): Student Welfare, Student Life, BizCom, The Ridge, VPC | see `nussu-activity.md` section 3 |
| `/committees` hub | Add the bodies not on the About page: ISR, commIT, ARCEU, NVE, Special Projects, Global Relations Unit (see section 3 below) | 040324 and others |
| `/clubs/*` | "Recent activity" (done for 10 clubs). CSC gets the full project list | `nussu-activity.md` section 5 |
| `/halls/*` | KEVII, Raffles and Temasek activity (done) | 010124, 100225, 110324 |
| `/get-involved` | Real recruitment calendar by body and month, with last deadlines (Exco Oct to Nov, Student Life Jan, Welfare Aug, ISR Aug, Ridge Aug, Union Camp Jan to Apr) | 071024, 150124, 120824, 190824, 170826 |
| `/feedback` | Union Walkabout (10 Apr 2025), Understanding Academic Concerns survey, Inter-University Network Survey | 070425, 080424, 191026 |
| `/campus-guide` | Tourist Taskforce, the crowd and pass rules (NUSSU's overcrowding work) | 200125, 070725 |
| `/partnerships` | BizCom partner examples and SPARKFEST 2026 (2 Sep 2026) | 200524 to 310826 |
| `/about` | A short "What we did" timeline, with 3 or 4 headline facts per year | `nussu-activity.md` |

## 3. New pages the activity justifies

Volumes are Singapore Keyword Planner averages from `keywords.csv` (pulled 3 Dec 2026). They are small, so these pages are built for relevance and as the
source-of-record for each event, not for volume.

| Page | Why | Primary keyword (vol) | Notes |
|---|---|---|---|
| `/events/2024`, `/events/2025`, `/events/2026` | A year archive of NUSSU events and the digest's top events, with links to each issue | nus events 2025 (10), nus events (210 on /events) | Build from `broadcasts.json`; one page per year, 500+ words each with a table. Low volume, high link value to the posts |
| `/events/runnus` | RunNUS is the Sports Club's flagship run: 27 Sep 2025, 19 Sep 2026 | runnus (110), runnus 2026 (90) | Strongest volume in the whole set. Needs Sports Club confirmation of facts and photos |
| `/events/sunnus` | Beach event: 6 Jul 2024 at Siloso, 21 Jun 2025 at Sentosa | sunnus (70), sunnus 2026 (20) | Same as above |
| `/events/inter-faculty-games` | IFG is the Sports Club's event | nus ifg 2026 (10), nus inter faculty games (10) | Low volume, high relevance. Pair with `/clubs/sports` |
| `/events/valentines-day`, `/events/movie-under-the-stars`, `/events/hallownus` | NUSSU Special Projects events with recurring editions (Valentine's 2025, MUTS 2025 and 2026, HallowNUS 30 Oct 2026) | nus halloween (10) | Group as one `/events/special-projects` page if single pages stay thin |
| `/events/global-cultural-festival` | ISR's flagship: 19 Mar 2025 and 26 Mar 2026 at UTown Plaza | none above floor | Pair with `/committees/isr` |
| `/events/sparkfest` | BizCom's 2 Sep 2026 sponsor festival | sparkfest nus (below floor) | New in 2026, create after it has happened |
| `/events/bizad-charity-run` | Business Club's run, 16 Jan 2027 | nus bizad charity run (30), bizad charity run 2027 (10) | Confirm with club |
| `/committees/isr` | International Students' Relations: buddy programme, Culture Connect, GCF, welfare packs | nus buddy programme (10) | 18 items in the digest |
| `/committees/commit` | Workshops and Cyberia camp (2024), hackathon (2026) | nus hackathon (70) | Only useful if NUSSU says commIT is still active (last item Apr 2026) |
| `/committees/arceu`, `/committees/nve`, `/committees/special-projects`, `/committees/global-relations` | Bodies that sent items but are not on the About page | none | Hold until NUSSU confirms how it names them (open question 21 in `nussu-facts.md`) |
| `/volunteer` (hub) with `/volunteer/<project>` | The Community Service Club is the biggest sender (190 items) and runs 25+ projects, each with its own Instagram and recruitment | nus csc (140), nus volunteering (50), nus community service club (30), ethelonter (10) | A project directory page on `/clubs/community-service` is cheaper first. Per-project pages (Project C.A.N., Ethelontêr, Paint-A-Home, Grant A Wish, CSC Day, We Are One) only after CSC gives facts |
| `/tourist-taskforce` | NUSSU's response to overcrowding: Student Associates, pass checks, UTown restrictions | nus tourist (10) | Link to `/campus-tour` and `/campus-guide` |
| `/perks` | BizCom's student perks and promo codes (31 items) as a living page of current deals | nus student discounts (20), nus promo codes (0), nus student perks (0) | Reasonable search intent, but codes expire. Needs BizCom to own it and a clear "valid until" on each |
| `/recruitment` | One calendar of every NUSSU and club recruitment, by month | nus exco recruitment (0) | Same data as `/get-involved`, so fold it in there |

Pages not worth building: per-hall pages for Eusoff, Kent Ridge and Sheares beyond the ones already planned (the emails give no content for them), and event pages for events
that other NUS offices run (Career Fest, Arts Festival).

## 4. Build order for the email content

1. Run the import script, review the 156 NUSSU items by hand for the type and organiser, and fix.
2. Blog: render the 8 existing slugs from data, correcting dates and dropping the emoji. Ship, check the 8 are still 200 and their canonicals are unchanged.
3. Blog: add the other 143 issues. Index the 131, `noindex` the 20 repeats. Submit the sitemap through the Search Console CLI.
4. `/events` hub with year archives and the "This week" block.
5. Enrich the `/work/*` pages and the entity pages with the "Run by" and "Recent activity" blocks.
6. New pages by volume: RunNUS, SunNUS, ISR, then the volunteer directory, then the rest as NUSSU confirms facts.

## 5. Checks before publishing

- Dates: the year of items with no year in their text comes from the issue date. Spot-check ten items that straddle a year end (Dec to Jan).
- Links: run a link check. Many sign-up forms in old posts are closed or removed.
- Copy: the check-copy script rejects em and en dashes. The emails contain both, so the import script must replace them with commas, hyphens or "to" in dates.
- Privacy: no personal Telegram handles or personal emails in any post.
- Open facts: see `nussu-facts.md` section 11 (questions still open: Union Camp 2026 dates, Student Life Fair 2025 dates, Freshman Welfare Gift, funds, election calendar).
