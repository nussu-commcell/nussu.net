# nussu.net content plan

Part 2 (sections 9 to 15, added 3 Dec 2026) extends this plan with entity sub-pages and replaces the tree in section 2.

Date: 3 Dec 2026. Inputs: `nussu-facts.md`, `peer-sites.md`, `keywords.csv`, `keyword-clusters.md`.
Scope: research and drafts only. Nothing under `nextjs/src` or `nextjs/public` was changed.

## 1. The finding

The site has 8 pages and 6 event pages and targets about 1,100 searches a month (nussu 320, nus supernova 260, nus rag
390 and a few more). The searches students actually make around NUSSU's territory are far larger and nobody
student-led answers them: Yusof Ishak House 9,900, NUS academic calendar 8,100, hall names about 24,000 together, NUS
campus map and shuttle bus about 5,300, Open House 5,500, financial aid and health centre about 4,600. nussu.net can
answer these as the student voice, with first-hand angles NUS pages do not have (NUSSU sits in YIH, runs the Open House
Student Village, leads FOP, and is the body the ten halls and colleges belong to).

Rules for the new pages (website-builder, Phase 3): one primary keyword per page, plain labels of one to three words,
no slogans, no hedging connectors, no em or en dashes, every fact sourced or `TODO`, copy that serves a
student's question. No thin AI pages: 8 strong pages first, the rest only when facts exist.

## 2. Site structure

Existing URLs stay exactly as they are (`/`, `/about`, `/resources`, `/freshman`, `/campus-life`, `/fop`,
`/yih-reopening`, `/campus-tour`, `/work/*`, `/blog/*`).

```
/                         Home (exists)
/about                    About (exists)
  /history                NEW   NUSSU history
  /faq                    NEW   What is NUSSU, FAQ
  /get-involved           NEW   Volunteer and join committees
/freshman                 Freshman (exists)
  /freshman-guide         NEW   Orientation guide
  /fop                    exists (rewrite, see section 6)
  /open-house             NEW
  /halls                  NEW   Halls and residential colleges hub
  /hostels                NEW   Hostel application guide
/campus-life              Campus Life (exists)
  /clubs                  NEW   CCAs, clubs, 14 constituent clubs
  /events                 NEW   Events hub (the 6 /work pages + calendar)
  /yusof-ishak-house      NEW
  /yih-reopening          exists
  /campus-guide           NEW   Map, shuttle bus, UTown, address
  /campus-tour            exists
  /work/rag-flag, /work/supernova, /work/student-life-fair, /work/union-camp   exist (enrich)
/resources                Resources (exists)
  /student-support        NEW   Money, health, counselling directory
  /welfare                NEW   NUSSU welfare: EWP, gift, Resilience Fund
  /academic-calendar      NEW   Key dates
  /blog/*                 exists (see section 6)
```

Navigation: keep the five top-level items (Home, About, Campus Life, Resources, Freshman) as in the Framer build.
Put the new pages under them in the menu overlay as above. The footer gets a "Guides" column (Halls, Clubs, Yusof Ishak
House, Open House, Student support, Academic calendar, FAQ) and legal links (Privacy, Accessibility). That keeps the
design 1:1 and gives every new page two or more internal links from every page.

Internal links (every spoke to its hub, every hub to `/about`):

| Page | Links out to | Links in from |
|---|---|---|
| /freshman-guide | /fop, /freshman, 4 event pages, /halls, /open-house, /campus-guide, /student-support, /faq | /freshman, /fop, home, footer |
| /halls | /hostels, /clubs, /freshman-guide, /about (associate bodies) | /freshman, /about, footer |
| /clubs | /work/student-life-fair, /get-involved, /about (constituent clubs), /events | /campus-life, /about, footer |
| /yusof-ishak-house | /yih-reopening, /about, /campus-guide, /clubs, /get-involved | /campus-life, /yih-reopening, home footer address |
| /open-house | /freshman-guide, /halls, /clubs, /campus-tour | /freshman, /campus-tour |
| /student-support | /welfare, /resources, /faq, /academic-calendar | /resources, footer |
| /history | /about, /yih-reopening, /work/rag-flag | /about |
| /faq | every new page | /about, footer |

## 3. Priority

Score = volume x NUSSU relevance (first-hand angle, facts available now). Phase 1 pages are drafted in `drafts/`.

| Rank | Page | Primary keyword | Vol/mo | Phase | Why |
|---|---|---|---|---|---|
| 1 | /yusof-ishak-house | yusof ishak house | 9,900 | 1 | Biggest cluster with a direct tie: NUSSU is based there, facts sourced from NUS news |
| 2 | /halls | nus halls | 880 (+hall names about 21,000) | 1 | Ten halls and colleges are NUSSU associate bodies, hub for 5,400-volume hall names |
| 3 | /open-house | nus open house | 1,900 (3,600 with 2026) | 1 | NUSSU ran the Student Village on 7 Mar 2026, yearly spike |
| 4 | /clubs | nus cca | 880 | 1 | 14 constituent clubs, SLF with 200+ groups, nusync 2,900 pulls navigational traffic |
| 5 | /student-support | nus student support | below floor (cluster 4,600) | 1 | Matches the /resources cards, financial aid 1,900, UHC 720 |
| 6 | /freshman-guide | nus orientation | 140 (cluster 770) | 1 | NUSSU leads FOP, existing /fop is a placeholder |
| 7 | /faq | nussu | 320 (cluster 680) | 1 | Brand and "what is" queries, FAQ schema |
| 8 | /history | nus history | 320 | 1 | 75 years, unique facts, and the 1958 RAG & Flag story |
| 9 | /academic-calendar | nus academic calendar | 8,100 | 2 | Large, but NUS Registrar owns it and dates need a yearly check: build once the official dates are confirmed (`TODO`) |
| 10 | /campus-guide | nus campus map | 2,900 | 2 | Needs NUS map and shuttle facts (read nus.edu.sg transport pages, blocked for curl) |
| 11 | /hostels | nus hostel | 480 | 2 | Fees and application are OSA data, copy from the full OSA page |
| 12 | /welfare | nus welfare pack | 20 | 2 | Low volume, core to what NUSSU does, needs real 2026/27 dates |
| 13 | /events | nus events | 210 | 2 | Calendar needs a data feed from NUSSU |
| 14 | /get-involved | nus volunteer | 50 | 2 | Needs recruitment dates for the 48th term |
| 15 | Enrich /work/* | nus rag 390, supernova 260, SLF 110 | about 1,100 | 2 | Existing pages, one paragraph each today |

Later: one page per hall (eusoff hall, sheares hall, kent ridge hall about 5,400 each) once NUSSU or the halls supply
facts; one page per constituent club.

## 4. Page specs

Each outline lists the H1 and H2s (three words or fewer, plain labels). Titles under 60 characters, descriptions under
160. Primary keyword in title, description, H1 and first paragraph.

### /yusof-ishak-house (Phase 1, draft: `drafts/yusof-ishak-house.md`)
- Primary: yusof ishak house (9,900). Secondaries: yih nus, nus yih, yusof ishak house nus.
- Purpose: the student guide to YIH, and the way into NUSSU's office, Club Room and Computer Lab.
- H1: Yusof Ishak House. H2s: What it is, Reopening, Level 4, Spaces, Food, Getting there, Clubs, FAQ.
- Sources: news.nus.edu.sg YIH reopening story, nussu.net/yih-reopening, nussu.net footer address, osa.nus.edu.sg/yih.
- Schema: Place/CollegeOrUniversity building not recommended, use `Place` with address and `FAQPage`, `BreadcrumbList`.

### /halls (Phase 1, draft: `drafts/halls.md`)
- Primary: nus halls (880). Secondaries: eusoff hall, kent ridge hall, sheares hall, king edward vii hall, raffles hall,
  temasek hall, nus residential colleges, rc4, tembusu.
- Purpose: one plain overview of the six halls and four colleges, their role as NUSSU associate bodies, how to choose.
- H1: NUS Halls. H2s: Overview, Eusoff Hall, Kent Ridge Hall, KEVII Hall, Raffles Hall, Sheares Hall, Temasek Hall,
  Residential Colleges, Choosing, Applying, Hall Life, FAQ.
- Sources: nussu.net/about (associate bodies), osa.nus.edu.sg/accommodation/hostel-options, hostel-option details TODO.

### /open-house (Phase 1, draft: `drafts/open-house.md`)
- Primary: nus open house (1,900). Secondaries: nus open house 2026 (3,600), open house student village.
- Purpose: what the Open House and the NUSSU Student Village are, a yearly page that updates each February.
- H1: NUS Open House. H2s: Overview, 2026 Edition, Student Village, What to Ask, Visiting, After Open House, FAQ.
- Sources: news.nus.edu.sg Open House 2026, NUSSU Instagram 26 Feb 2026, nus.edu.sg/openhouse/home.

### /clubs (Phase 1, draft: `drafts/clubs.md`)
- Primary: nus cca (880). Secondaries: nus cca list, nus clubs, nus clubs and societies, nus sports, interest groups.
- Purpose: help a student find a CCA and a faculty club, and say what the 14 constituent clubs are.
- H1: NUS Clubs. H2s: CCAs, Constituent Clubs, Faculty Clubs, Open Clubs, How to Join, Student Life Fair, Starting a Group, FAQ.
- Sources: nussu.net/about (14 clubs), Regulation 9, osa.nus.edu.sg FOP page (CCA categories, NUSync links).

### /student-support (Phase 1, draft: `drafts/student-support.md`)
- Primary: nus student support (below floor). Secondaries: nus financial aid, nus uhc, nus bursary, nus student insurance,
  nus counselling, nus care unit.
- Purpose: a directory of who to ask for money, health and safety problems, with NUSSU's own funds first.
- H1: Student Support. H2s: Money, NUSSU Funds, Health, Counselling, Safety, Insurance, Academic, NUSSU Help, FAQ.
- Sources: nussu.net/resources cards and links, nussu.net/about President's Message, nus.edu.sg/hwb, care.nus.edu.sg.

### /freshman-guide (Phase 1, draft: `drafts/freshman-guide.md`)
- Primary: nus orientation (140). Secondaries: nus orientation 2026, orientation camp, week 0, fop, freshman guide.
- Purpose: the one page a new student reads in June to know what FOP is and what to do each week.
- H1: Freshman Guide. H2s: FOP, Camps, Timeline, RAG & Flag, Student Life Fair, Supernova, Halls, International, FAQ.
- Sources: nussu.net/freshman camp windows, osa.nus.edu.sg/freshman-orientation-programme (+ history).

### /faq (Phase 1, draft: `drafts/faq.md`)
- Primary: nussu (320). Secondaries: nus su, nus students union, nussu president, nus student council.
- Purpose: answer "What is NUSSU?" and 12 more questions in plain words, with FAQPage schema.
- H1: NUSSU FAQ. H2s: About, Membership, Council, Funds, Events, Support, Contact.
- Sources: Regulation 9, Statute 5, nussu.net/about.

### /history (Phase 1, draft: `drafts/history.md`)
- Primary: nus history (320, university-intent) plus NUSSU history. Secondaries: nus founded, nus 1949, university of malaya.
- Purpose: a short factual timeline from UMSU in 1949 to NUSSU today, RAG & Flag in 1958, YIH in 2025.
- H1: NUSSU History. H2s: 1949, Name Changes, RAG & Flag, Orientation, YIH, Today, Archive.
- Sources: Wikipedia RAG & Flag, OSA FOP history, nussu.net/about and /yih-reopening, J.SEA Studies.

### Phase 2 outlines (not drafted)
- /academic-calendar: H1 Academic Calendar. H2s: Semesters, Special Term, Recess Week, Exams, ModReg, Leave, Links. Needs official dates.
- /campus-guide: H1 Campus Guide. H2s: Map, Shuttle Bus, UTown, Libraries, Address, Visitors, Tours.
- /hostels: H1 NUS Hostels. H2s: Types, Fees, Application, Timeline, Meal Plans, FAQ. Needs OSA rates page.
- /welfare: H1 Student Welfare. H2s: Exam Pack, Freshman Gift, Resilience Fund, Projects, Council Funding, Apply.
- /events: H1 Events. H2s: Signature, This Week, Calendar, Past, Submit. Needs a data source.
- /get-involved: H1 Get Involved. H2s: Committees, Union Camp, Supernova, BizCom, The Ridge, VPC, Apply.
- Enrich /work/rag-flag: add History, How it Works, Beneficiaries, Join, FAQ (use `nussu-facts.md` section 5). Same for
  Supernova, SLF, Union Camp. Add the `Event` JSON-LD with real dates.

## 5. Structure for every new page (Aplus pattern)

Each page uses the shared section library: hero with CTA, a facts strip, 4 to 8 content sections, an FAQ block (with
FAQPage schema), "Related guides" links, and a closing "Contact NUSSU" band. Hubs 500+ words, guides 800 to 1,200. Keep
the Framer design tokens already in `src/styles` and the existing `Page` shell. No new design system.

## 6. SEO fixes on existing pages

From the live crawl on 3 Dec 2026.

| # | Page | Problem | Fix |
|---|---|---|---|
| 1 | All pages | One meta description for every page (the home text) | Write a unique 120 to 160 character description per page (examples below) |
| 2 | /fop | No H1, no H2, placeholder lorem ipsum and "FOP 2025", title "... - FOP" | Replace with real copy or 301 to /freshman-guide. Until then set `noindex` |
| 3 | /work/* (6 pages) | No H1 on the page (title is not a heading); one H2; empty alt text | Make the title an H1, add H2s (About, Details, Related), write alt text |
| 4 | /resources | H1s repeated: "Resources", "Financial Aid", "Scholarships" | One H1, card titles as H3 |
| 5 | /freshman | Three H1s ("Freshman", "Join us at NUS Freshmen Orientation Program 2026", "Join us at NUS Open House Student Village!") | One H1, rest as H2 or H3. FAQ answers are script-loaded and invisible to crawlers: render them in the HTML |
| 6 | /about | Office holder names are H2s, with 2,159 words of content | Names as H3 or `p`, add H2s "Vision", "Council", "Funds", "Clubs" |
| 7 | / | H1 "Empowering Students, Shaping Futures" appears twice in the HTML (responsive variants) and no keyword in it | Render one H1 and add a first paragraph with "NUS Students' Union (NUSSU)", events and welfare |
| 8 | /blog/* (8 posts) | Embed-only broadcast pages (no text), emoji titles, dates that look wrong (post dated 8 Jul 2024 embeds `170325` which reads as 17 Mar 2025) | Either write each as a short text article or `noindex` them. Fix dates. Drop emoji from titles and slugs going forward |
| 9 | /campus-tour (static HTML) | Title and copy use an em dash, no JSON-LD, outside the Next metadata layer, canonical present | Move into the app or edit the HTML: replace the dash, add `WebPage` and `FAQPage` schema |
| 10 | /work/student-life-fair | The two dates conflict ("13 - 14 August 2025" vs "14th and 15th") | Correct the page after checking with NUSSU (open question 12) |
| 11 | /work/freshman-welfare-gift, /exam-welfare-pack | Date field "Semester 1 Week 3/4" is a placeholder | Replace with real dates or remove |
| 12 | Whole site | No JSON-LD at all | Add `Organization` (name, url, logo, address, sameAs for Instagram, TikTok, LinkedIn, Telegram, parentOrganization NUS), `WebSite`, `BreadcrumbList`, `FAQPage` on /faq and guides, `Event` on the four flagship events |
| 13 | Whole site | No `llms.txt`, sitemap has no `lastmod` | Add `llms.txt` and `lastmod` from the content date |
| 14 | Whole site | No privacy or cookie page although GA4 and AdSense run | Add /privacy (legal long-form) and link it in the footer |
| 15 | Whole site | Home has 14 of 19 images with empty alt | Write alt text for content images, leave decorative ones empty |
| 16 | Whole site | Main nav links only to 5 pages and the work pages are reachable only from the home carousel | Add the Guides footer column and in-text links as in section 2 |
| 17 | Titles | Pattern "NUS Students' Union (NUSSU) Official Website - About" repeats the long brand | Use "<Primary keyword> | NUSSU" under 60 characters, see below |
| 18 | OG image | One shared image for every page | Per-page 1200x630 JPEG under 300 KB (the social-preview rule in CLAUDE.md) |

Title and description examples (all counted):

| Page | Title | Description |
|---|---|---|
| / | NUSSU: NUS Students' Union, Events and Welfare | The NUS Students' Union (NUSSU) runs RAG & Flag, Union Camp, Supernova, welfare packs and funds for NUS undergraduates. |
| /about | About NUSSU: Council, Clubs and History | How the NUS Students' Union is run: the Executive Committee, 14 constituent clubs, 10 halls and colleges, and 75 years of history. |
| /resources | NUS Student Resources | NUSSU guides for NUS students: academic calendar, financial aid, counselling, insurance and the Care Unit. |
| /freshman | NUS Freshman Orientation | FOP camps, RAG & Flag, Student Life Fair and Supernova for new NUS students, with dates and sign-ups. |
| /yusof-ishak-house | Yusof Ishak House (YIH) NUS Guide | Student guide to Yusof Ishak House: NUSSU on Level 4, the Oct 2025 reopening, study spaces, studios, food and how to get there. |
| /halls | NUS Halls and Residential Colleges | The six halls and four residential colleges at NUS: how they differ, what each offers and how to choose. |
| /open-house | NUS Open House 2026 Guide | NUS Open House at University Town: what to see, the NUSSU Student Village, and questions to ask current students. |
| /clubs | NUS CCAs, Clubs and Societies | Find an NUS CCA: sports, arts, interest groups, faculty clubs and the 14 NUSSU constituent clubs. |
| /student-support | NUS Student Support Guide | Where NUS students get help: NUSSU funds, financial aid, UHC, counselling, Care Unit and insurance. |
| /freshman-guide | NUS Orientation Guide | The NUS orientation timeline for freshmen: camps, FOP, RAG & Flag, Student Life Fair and Supernova. |
| /faq | NUSSU FAQ: What Is the NUS Students' Union? | Answers on NUSSU membership, the Council, funds, events and how to get help. |
| /history | NUSSU History Since 1949 | From the University of Malaya Students' Union to NUSSU: RAG & Flag in 1958 and the 2025 YIH reopening. |

## 7. Order of work for the build

1. Fix section 6 items 1 to 7, 12 to 14 (no new design, fast).
2. Build the 8 Phase 1 pages from `drafts/` using the shared sections.
3. Edward or NUSSU answers the open questions in `nussu-facts.md` (the history dates, RAG & Flag totals, Union Camp 2026,
   hall facts) and Phase 2 starts.
4. After launch: submit the sitemap through the Search Console service account CLI (`gsc.mjs sitemap`), check queries at 4
   and 8 weeks, then decide on per-hall pages.
5. Refresh dates every August and every February (Open House).

## 8. What this plan does not claim

- It does not promise rankings against nus.edu.sg. It picks searches where a student voice with first-hand angles can
  win a spot, and says so per cluster.
- Volumes are Singapore Planner averages with close variants merged. No second tool was allowed, and SERPs were not
  checked, so confirm intent for the hall names before building per-hall pages.


---

# Part 2: entity pages, more pages, full sitemap

## 9. Decisions

| Question | Decision | Why |
|---|---|---|
| Clubs | One page per constituent club at `/clubs/<slug>` under the `/clubs` hub | UCL, Manchester and Imperial do the same (peer-sites.md). Volumes are small except CDE Club (320) and Computing Club (70), so these pages are earned by relevance and by being the only page that lists each club's events and links |
| Halls and colleges | `/halls/<slug>` for the six halls, `/colleges/<slug>` for the four colleges. No `/associate-bodies` section | Hall names carry real volume (Eusoff 5,400, Sheares 5,400, Kent Ridge Hall 5,400, King Edward VII 2,900, Raffles 1,900). A separate associate-bodies hub would split links. `/about` keeps the term and links to both hubs |
| Houses and Acacia | No pages yet | OSA lists four Houses and Acacia College, but NUSSU's About page does not. Ask NUSSU first. "nus houses" is 720 and "nus valour house" 480, so they are worth a hub later |
| Committees | `/committees/<slug>` for the five NUSSU committees under a `/committees` hub | The Ridge alone is 880 a month ("the ridge nus"). The rest are small but they are NUSSU's own bodies |
| Events | Keep `/work/<slug>` as the event page (they are indexed, and 301ing adds risk). Add an `/events` hub. No `/events/<slug>` duplicates. Club events (Inter-Faculty Games, OVERDRIVE, CDE Day, Kent Ridge Ministerial Forum) live as sections on their club pages until a page is earned | Event keywords are tiny (nus inter faculty games 10, cde day 10, nus arts festival 70, overdrive nus 10) |
| Academic calendar | Build `/academic-calendar` as a plain-language guide that links to the Registrar and never copies dates | The 8,100 searches are for the calendar itself, which only the Registrar can serve. The guide wins ModReg, recess week and leave-of-absence queries (about 600 together) and passes readers on |
| Careers, alumni, internships | Skip | "nus careers" 5,400, "nus internships" 390 and "nus alumni" 390 belong to NUS Centre for Future-ready Graduates and the Alumni Office. NUSSU has no first-hand angle |

## 10. Full sitemap tree

New URLs are marked NEW. Everything else exists today. Hubs are in bold.

```
/                                   Home
/about                              About
  /history                          NEW
  /faq                              NEW
  /get-involved                     NEW
  /feedback                         NEW
  /partnerships                     NEW
  **/committees**                   NEW hub
    /committees/student-welfare     NEW
    /committees/student-life        NEW
    /committees/bizcom              NEW
    /committees/the-ridge           NEW
    /committees/vpc                 NEW (hold until NUSSU supplies a description)
/freshman                           Freshman
  /freshman-guide                   NEW
  /fop                              exists (rewrite or redirect)
  /open-house                       NEW
  **/halls**                        NEW hub (associate bodies: halls)
    /halls/eusoff                   NEW
    /halls/kent-ridge               NEW
    /halls/king-edward-vii          NEW
    /halls/raffles                  NEW
    /halls/sheares                  NEW
    /halls/temasek                  NEW
  **/colleges**                     NEW hub (associate bodies: residential colleges)
    /colleges/capt                  NEW
    /colleges/rc4                   NEW
    /colleges/tembusu               NEW
    /colleges/rvrc                  NEW
  /hostels                          NEW (not drafted, needs OSA rates page)
/campus-life                        Campus Life
  **/clubs**                        NEW hub
    /clubs/arts-and-social-sciences NEW
    /clubs/business                 NEW
    /clubs/computing                NEW
    /clubs/science                  NEW
    /clubs/law                      NEW
    /clubs/medicine-and-nursing     NEW
    /clubs/dental                   NEW
    /clubs/design-and-engineering   NEW
    /clubs/nus-college              NEW
    /clubs/conservatory             NEW
    /clubs/sports                   NEW
    /clubs/cultural-activities      NEW
    /clubs/community-service        NEW
    /clubs/political-association    NEW
  **/events**                       NEW hub
    /work/rag-flag                  exists (enrich)
    /work/student-life-fair         exists (enrich)
    /work/supernova                 exists (enrich)
    /work/union-camp                exists (enrich)
    /work/exam-welfare-pack         exists
    /work/freshman-welfare-gift     exists
  /yusof-ishak-house                NEW
  /yih-reopening                    exists
  /campus-guide                     NEW
  /campus-tour                      exists
/resources                          Resources
  /student-support                  NEW
  /welfare                          NEW
  /funding                          NEW
  /academic-calendar                NEW
  /sustainability                   NEW
  /blog/*                           exists (8 posts, fix or noindex)
/privacy, /accessibility            NEW (legal, long form)
```

Counts: 20 new hub or top-level pages (8 Phase 1 + academic-calendar, campus-guide, hostels, welfare, events, get-involved +
colleges, committees, funding, sustainability, feedback, partnerships) and 29 entity pages (14 clubs, 6 halls, 4 colleges, 5
committees). That is 49 new URLs on top of the 8 pages and 6 event pages that exist. Add /privacy and /accessibility for 51.

Drafted: 48 of the 49 (everything except /hostels), as `drafts/*.md` (hubs and top-level) and `drafts/<hub>/<slug>.md` (entities).

## 11. Navigation and footer placement

Keep the five Framer top-level items. Children appear in the menu overlay under their parent, as a second line of links, and
all hubs appear in the footer.

| Menu item | Children shown |
|---|---|
| Home | none |
| About | History, FAQ, Committees, Get involved, Feedback, Partnerships |
| Freshman | Freshman guide, FOP, Open House, Halls, Colleges, Hostels |
| Campus Life | Clubs, Events, Yusof Ishak House, Campus guide, Campus tour |
| Resources | Student support, Welfare, Funding, Academic calendar, Sustainability |

Footer: keep "Student welfare" and "Student life" and the feedback form, and add a "Guides" column with Clubs, Halls, Colleges,
Committees, Events, Yusof Ishak House, Open House, Student support, FAQ, and a legal row with Privacy and Accessibility.

## 12. Internal linking rules

Every entity page and hub is wired by the same rules, which the generator in the data shape below can enforce.

1. **Hub to child.** A hub lists every child as a link with a one-line description (clubs, halls, colleges, committees).
2. **Child to hub and About.** Each child ends with "Back to the hub" and "About".
3. **Child to siblings.** Three related siblings per child, chosen by the `related` field (drafts use the same faculty cluster,
   the same hall type or the same cell).
4. **Child to events.** `events` lists the `/work/*` pages related to it (RAG & Flag for halls and colleges, Supernova for the
   Cultural Activities Club, and so on).
5. **Event to entities.** The `/work/*` pages gain a "Run by" block: Supernova to the Cultural Activities Club and Student Life;
   RAG & Flag to the halls, colleges and faculty clubs; Student Life Fair to Student Life and the clubs hub.
6. **Guides to hubs.** `/freshman-guide`, `/open-house`, `/campus-guide` and `/student-support` link to the hubs they mention.
7. **FAQ to everything.** `/faq` links to every hub.
8. **No orphan.** Each page has at least two in-links from different parents. The sitemap check script in section 14 enforces it.

| Page | Links out to | Links in from |
|---|---|---|
| /clubs | 14 clubs, /work/student-life-fair, /get-involved, /funding | /campus-life, /about, /freshman-guide, footer |
| /clubs/<slug> | hub, three siblings, event pages, /about | /clubs, siblings, events, /faq |
| /halls | 6 halls, /colleges, /hostels, /open-house | /freshman, /about, footer |
| /halls/<slug> | /halls, three siblings, /hostels, /work/rag-flag | /halls, siblings, /freshman-guide |
| /colleges | 4 colleges, /halls, /hostels | /halls, /freshman, footer |
| /committees | 5 committees, /get-involved, /about | /about, footer |
| /committees/<slug> | hub, siblings, event pages, /get-involved | /committees, /get-involved, event pages |
| /events | 6 work pages, club event pages, /welfare | /campus-life, home, footer |
| /funding | /clubs, /sustainability, /partnerships | /resources, /clubs, /get-involved |

## 13. Data shape for entity pages

One typed array per hub in `src/content/`, like `src/content/work.ts`. The pages, hub lists, sitemap and related links are all
generated from it. `docs/research/entities.json` is the full registry for all 29 entities in nearly this shape, with a source URL on
every fact. Use it as the seed.

```ts
// src/content/entities.ts
export type Hub = "clubs" | "halls" | "colleges" | "committees";
export type Sourced = { text: string; source: string };       // every fact carries a URL
export type Link = { label: string; url: string };

export type Entity = {
  hub: Hub;
  slug: string;                 // /clubs/<slug>, /halls/<slug> ...
  name: string;                 // legal or listed name, as on nussu.net/about
  short: string;                // CDE Club, KRH, BizCom
  kind: "constituent club" | "hall of residence" | "residential college" | "NUSSU committee";
  serves: string;               // who it is for, plain words
  intro: string;                // first paragraph, holds the primary keyword
  facts: Sourced[];             // what it is and does
  flagship: Sourced[];          // events and programmes
  links: Link[];                // official site, Instagram, Telegram, contact
  join: string;                 // how to join or contact
  keyword: { primary: string; volume: number | null; secondary?: { term: string; volume: number | null }[] };
  related: string[];            // sibling slugs in the same hub
  events: string[];             // slugs of /work/<slug> pages
  sources: string[];            // page-level source URLs
  todo: string[];               // blocks publishing while non-empty for the fields it names
  seo: { title: string; description: string };   // title under 60, description under 160
  updated: string;              // ISO date, feeds sitemap lastmod and the "last checked" line
};

export const clubs: Entity[] = [ /* 14 */ ];
export const halls: Entity[] = [ /* 6 */ ];
export const colleges: Entity[] = [ /* 4 */ ];
export const committees: Entity[] = [ /* 5 */ ];

export const byHub = { clubs, halls, colleges, committees } as const;
export const entityBySlug = (hub: Hub, slug: string) => byHub[hub].find((e) => e.slug === slug);
export const relatedEntities = (hub: Hub, slug: string) =>
  entityBySlug(hub, slug)!.related.map((s) => entityBySlug(hub, s)!).filter(Boolean);
```

Routes: `src/app/<hub>/[slug]/page.tsx` with `generateStaticParams`, `generateMetadata` from `seo`, JSON-LD (`Organization`
with `parentOrganization` NUSSU, `BreadcrumbList`, `FAQPage`), and a shared `EntityPage` component using the existing
page shell. The sitemap adds every entity with `updated` as lastmod. A `prebuild` check fails the build on em or en dashes, titles over
60 or descriptions over 160 characters, and on any `todo` left in a field marked live.

Guard rails: no member names, no personal emails (the drafts only use mailboxes that NUS or NUSSU publish), and no dates or numbers
without a `source`.

## 14. Build order

1. **Fixes** (section 6 items 1 to 7, 12 to 14) and the `entities.ts` data layer with the EntityPage component.
2. **Hubs and Phase 1 guides:** /clubs, /halls, /colleges, /committees, /events, /yusof-ishak-house, /open-house,
   /freshman-guide, /student-support, /faq, /history. Hub pages first so the children have somewhere to link.
3. **Hall pages** (6): the keyword data backs them, and OSA supplies most facts.
4. **Colleges (4)** and **committees (5, hold the VPC)**.
5. **Club pages (14)**, starting with CDE, Computing, Science, Law, Medicine and Nursing, which have the most facts, then the rest as
   NUSSU supplies socials.
6. **Top-level support pages:** /welfare, /funding, /campus-guide, /get-involved, /feedback, /sustainability, /partnerships,
   /academic-calendar, /hostels.
7. **Enrich /work/\*** with the "Run by" blocks and event schema.
8. **Legal** (/privacy, /accessibility), `llms.txt`, per-page OG images.
9. Submit the sitemap, check queries at 4 and 8 weeks, then decide on House pages, per-event pages and per-club sub-pages.

Each step ships on its own. A page whose `todo` still names a field it needs (for example a socials link) can ship with that
line removed, but never with an invented value.

## 15. New gaps found

From the peers and keywords, beyond the first plan:

| Gap | Peer evidence | Page | Volume | Status |
|---|---|---|---|---|
| Funding for student groups | Imperial student experience fund, Manchester grants | /funding | below floor | drafted |
| Feedback and student voice | Oxford studentvoice, Manchester ideas | /feedback | 30 | drafted |
| Partnerships and sponsors | Oxford, Manchester, UMSU advertise-with-us | /partnerships | 10 | drafted |
| Sustainability | UCL, Imperial sustainability pages | /sustainability | 170 | drafted |
| Elections and democracy | Manchester elections, UMSU council | /elections | below floor | not drafted, needs NUSSU election facts |
| Student media | UMSU media department | /committees/the-ridge | 880 | drafted |
| Accessibility statement | all peers | /accessibility | none | not drafted, standard legal page |
| Houses (Helix, LightHouse, Pioneer, Valour) | none | /houses | 720 (valour house 480) | held, ask NUSSU |
| Careers, alumni, internships | UCL, Manchester jobs | none | 5,400, 390, 390 | skipped, NUS offices own them |


---

## Part 3: Houses, Acacia and the six units (3 Dec 2026)

NUSSU Communications confirmed the four Houses, Acacia College and six units (ISR, commIT, ARCEU, NVE, Special Projects, Global Relations Unit) as NUSSU bodies. Additions to the tree in section 10:

```
/freshman
  **/houses**                       NEW hub (nus houses 720)
    /houses/helix                   NEW (nus helix house 110)
    /houses/lighthouse              NEW (nus lighthouse 140)
    /houses/pioneer                 NEW (nus pioneer house 140)
    /houses/valour                  NEW (nus valour house 480)
  /colleges/acacia                  NEW (fifth college)
/about
  /committees/isr                   NEW  (units sit under the committees hub)
  /committees/commit                NEW
  /committees/arceu                 NEW  (External Cell)
  /committees/global-relations      NEW  (External Cell)
  /committees/nve                   NEW
  /committees/special-projects      NEW  (Student Life Cell)
```

New count: 20 + 1 hub (houses) = 21 hub or top-level pages, and 29 + 11 = 40 entity pages (14 clubs, 6 halls, 4 houses, 5 colleges, 11 committees and units). All have drafts except `/hostels`.
The `Entity` type in section 13 gets two changes: `hub` adds `"houses"`, and `kind` adds `"house"` and `"NUSSU unit"`. The nav "Freshman" menu adds Houses.
Edward's confirmations also change the plan: the Tourist Taskforce is a paid role (use on `/campus-guide` and `/get-involved`), Union Camp 2026 timing follows 2025, and `/events/runnus` and similar pages
still wait on club facts.
