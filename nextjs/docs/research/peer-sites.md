# Peer student union sites

Crawled 3 Dec 2026 with curl: homepage links, then second-level links, up to 70 URLs per site, with title, H1, up to
8 H2s and JSON-LD types. Raw data: `peer-pages.csv` (397 rows, columns site, url, title, h1, h2s, jsonld_types).

Note: `peer-pages.csv` keeps titles exactly as the peers wrote them, so a few contain their en dashes.

## Coverage and limits

| Site | Pages in CSV | Notes |
|---|---|---|
| UCL Students' Union (studentsunionucl.org) | 66 | No public sitemap.xml (404). Navigation crawl. |
| Oxford SU (oxfordsu.org) | 54 | No sitemap.xml. Navigation crawl. Deep `/advice/` section. |
| Manchester SU (manchesterstudentsunion.com) | 66 | No sitemap.xml. Navigation crawl. |
| UMSU, University of Melbourne (umsu.unimelb.edu.au) | 68 | No sitemap.xml. Navigation crawl. |
| UNSW Arc (arc.unsw.edu.au) | 46 | Page content is script-rendered, so H1 and H2 columns are mostly empty. URLs and sections are real. |
| Imperial College Union (imperialcollegeunion.org) | 70 | Real sitemap.xml read (140 KB), 70 shallowest URLs sampled. Added because it has the cleanest page-type structure. |
| NTU Students' Union | 69 rows, mostly ntu.edu.sg | ntusu.org did not answer (connection failed from here, retry later). Only the NTU Students' Union Council page on ntu.edu.sg is a true peer page. |

Imperial was added as a seventh peer because its sitemap is complete. Peers use little schema, so correct Organization,
FAQPage and Event markup is a cheap way for nussu.net to stand out.

Singapore context: NTU's union page is a single page inside the university site, which is the same position NUSSU is in
on nus.edu.sg, so nussu.net can own searches that NTU's students' union does not.

## Page types the peers have

Counted from the CSV (a tick means at least one page of that type).

| Page type | UCL | Oxford | Manchester | UMSU | UNSW Arc | Imperial | nussu.net |
|---|---|---|---|---|---|---|---|
| Clubs and societies directory | yes (/groups, /clubs-societies) | commonrooms | yes (/activities A-Z) | yes (/buddy-up/clubs) | yes (/clubs) | yes (/activities/a-to-z) | no (14 names in one carousel on /about) |
| One page per club or society | yes (/clubs-societies/<name>) | no | yes (A-Z entries) | no | yes | yes | no |
| Officers and team (own page, one per role) | yes (/officers, /officer/<role>) | no | yes (/execs) | yes (/about/president, /secretariat) | no | no | partly (cards on /about) |
| Advice and support hub | yes | yes (/advice, 17+ topic pages) | yes (/advice, 5 topics) | yes (/support) | yes (/support, /wellness) | yes (/help-and-support) | partly (/resources cards link out) |
| Freshers hub | no | yes (/freshers, time slots, accessibility) | essentials | yes (/guide, Welcome) | yes (/orientation) | give-it-a-go | /freshman and /fop (thin, /fop has placeholder text) |
| What's on, events calendar | yes (/whats-on) | term card | yes (/events) | things-to-do | yes (/events, one URL per event) | events-trips | no (Key Events carousel only) |
| News or articles (real text) | yes (/news, /articles/<slug>) | yes (/news) | yes | yes (/about/news-and-media) | yes (/stories) | yes (/blog) | no (8 embedded broadcast pages, no text of their own) |
| Volunteering and RAG (charity) | yes (community-volunteering, make-difference) | yes (/opportunities/rag) | giveitago | yes (/buddy-up/volunteer) | yes (/volunteer) | yes (/volunteering) | RAG & Flag only as one work page |
| Elections and democracy | policy zones, union executive | studentvoice | yes (/elections, /leadmcr) | studentscouncil | board | representation | no |
| Campaigns and policy | yes (/policy, /representing-your-interests) | studentvoice | yes (/campaigns, /ideas) | regulations-policy | strategy | union-policies | no |
| How we are run, governance | board-of-trustees | about-us/howwework | how-we-re-run | about/umsu, regulations | board | about-us/how-were-run | org structure images only |
| Impact report and strategy | social-impact | impact-report, our-strategy | awards | ssaf | strategy | impact-report | no |
| Funding and grants | no | welfare products | graduation-grant, gender-expression fund | ssaf | savers, rewards | student-experience-fund | funds only inside the President's message |
| Jobs and work with us | no | staff vacancies | /jobs, /jobshop | get-a-job | /jobs | /jobs | no |
| Discounts and deals | union-deals | no | discounts-offers | no | savers, rewards | eat-drink-shop | no |
| Communities or networks (international, women, queer...) | networks | commonrooms | diversity-and-liberation | /communities/* (8) | irc, pgc, src | no | no |
| Contact, accessibility, privacy, cookies | yes | yes | yes | yes | yes | yes | footer feedback form only |
| Structured data (JSON-LD) | 1 page (Organization) | none found | none found | 54 of 68 pages (WebSite only) | 45 of 69 (WebPage, WebSite) | none found | none |

## What stands out

1. Every peer has a clubs directory with a page per club. This is where search volume sits for a Singapore union
   (nus cca 880, nus cca list 210, nus clubs 170, nus clubs and societies 110, nusync 2,900).
2. Oxford and Manchester break advice into narrow topic pages (rent without a guarantor, academic appeals, bike theft,
   pantry). Narrow pages answer real questions and rank. NUSSU has welfare and support content but only as outbound
   links on `/resources`.
3. Imperial and Oxford publish a "What we do" / "Quick guide" page. A "what is NUSSU" page is the equivalent and
   serves brand searches (nussu 320, nus su 170, nus students union 140).
4. UCL, Oxford and Manchester publish officers and elected team with pages per role. NUSSU lists eight office holders
   on `/about`. A team page would need yearly updates, so it is lower priority.
5. The peers run a real news or articles feed. NUSSU's `/resources` posts are 8 embedded broadcast pages with emoji
   titles and no text, so Google sees almost no content on them.
6. Oxford has a RAG page under opportunities, the same charity tradition as NUSSU RAG & Flag.
7. UMSU and Melbourne's neighbours separate "Communities" (international, queer, women, disabilities). NUS has
   international student orientation (Week 0 camps) that nussu.net mentions in one line.
8. Peers have legal pages (privacy, cookies, terms, accessibility). nussu.net has none, and it runs GA4 and AdSense, so
   a privacy page matters.

## Page types that do not transfer

- Bars, shops, venues (UCL, Manchester, Imperial run trading arms).
- Advice services staffed by professional advisers: NUS runs these through OSA, UCS and UHC. NUSSU should link and
  explain, not claim to provide them.
- Elected sabbatical officers with salaries: NUSSU Exco members are student volunteers.
