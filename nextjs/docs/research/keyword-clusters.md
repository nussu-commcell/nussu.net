# Keyword clusters

Source: Google Ads Keyword Planner API (v23), customer 4654663603, geo Singapore (2702), language English (1000),
pulled 3 Dec 2026. Calls: `generateKeywordIdeas` (30 batch seeds, 95 single seeds, siteSeed on nussu.net, nus.edu.sg
and nus.edu.sg/osa) and `generateKeywordHistoricalMetrics` (171 candidate keywords). 235 relevant keywords are in
`keywords.csv` with volume, competition, bids, peak month, target page and source. No Semrush, no browser sign-in.

## How to read the numbers

- Volume is the rounded 12-month monthly average for Singapore. Planner merges close variants, so "nus address",
  "nus address singapore" and "address of national university of singapore" all show 1,300: that is one demand, not
  three. Totals below use the primary keyword plus variants that are clearly different searches.
- Competition is LOW on every row that has data, and top-of-page bids are blank or about S$3 to S$10: nobody is bidding.
  This is an organic niche, and the main rival is nus.edu.sg itself (OSA, Registrar, Libraries).
- "0" means below Planner's floor, not zero. Intent still earns a page when the page is also NUSSU's job
  (welfare, the Resilience Fund, the exam pack).
- SERPs were not checked. `kent ridge` (18,100) is mostly the area, MRT and address, `nus libraries` (22,200) belongs to
  NUS Libraries, and faculty names (`nus law` 6,600) belong to the schools: all excluded. Hall names (eusoff hall 5,400)
  look right but verify with a live SERP check before building.
- NUSSU is a small brand: `nussu` 320, `nus su` 170, `nus students union` 140. The volume is in what students need,
  not in the union's name. That is why the plan builds around guides, not brand pages.
- Seasonality was not pulled per month. Orientation, Open House (Feb to Mar) and hostel application terms are
  seasonal, so check the peak month column in the CSV before scheduling updates.

## Cluster map: one primary keyword per page

New pages are marked NEW. Existing pages keep their URL.

| Page | Primary keyword | SG vol/mo | Secondary keywords (become H2 topics) | Competition | NUSSU relevance |
|---|---|---|---|---|---|
| NEW /yusof-ishak-house | yusof ishak house | 9,900 | yih nus 210, nus yih 210, yusof ishak house nus 110 | LOW | High: NUSSU's base, Level 4, reopened Oct 2025 |
| NEW /academic-calendar | nus academic calendar | 8,100 | nus recess week 210, nus modreg 210, nus semester dates 50, nus leave of absence 50, nus module bidding 40, nus exam timetable 30 | LOW (bid S$3.83) | Medium: /resources already has a card; official source is NUS Registrar |
| NEW /halls | nus halls | 880 | eusoff hall 5,400, kent ridge hall 5,400, sheares hall 5,400, king edward vii hall 2,900, raffles hall nus 1,900, nus residential colleges 390, rc4 nus 170, temasek hall nus 140, nus tembusu 140 | LOW | High: 10 halls and colleges are NUSSU associate bodies |
| NEW /campus-guide | nus campus map | 2,900 | nus shuttle bus 2,400, nus address 1,300, nus utown 880, lower kent ridge road 880, nus isb 390, nus campus tour 110 | LOW | Medium: Campus Tour page exists, NUSSU is at YIH |
| NEW /open-house | nus open house | 1,900 | nus open house 2026 3,600, nus open house student village 0 | LOW (bid S$10.48) | High: NUSSU runs the Student Village |
| NEW /hostels | nus hostel | 480 | nus hostel fees 480, nus hall application 480, nus hostel application 390 | LOW (bid S$3.93) | Medium: OSA runs applications, NUSSU explains and links |
| NEW /student-support | nus student support | below floor | nus financial aid 1,900, nus uhc 720, nus university health centre 590, nus bursary 210, nus student insurance 170, nus counselling 140, nus care unit 70, nus mental health 40 | LOW | High: matches the /resources cards and the welfare cell |
| NEW /clubs | nus cca | 880 | nus cca list 210, nus clubs 170, nus clubs and societies 110, nus sports 110, nus interest groups 40, nus societies 40 | LOW | High: 14 constituent clubs, Student Life Fair (200+ groups) |
| NEW /freshman-guide | nus orientation | 140 | nus orientation 2026 260, nus orientation camp 50, nus week 0 40, nus freshman guide 40, nus fop 30 | LOW | High: NUSSU leads FOP |
| NEW /welfare | nus welfare pack | 20 | nus exam welfare pack 0, nus resilience fund 0, nussu council funding 0, nus freebies 0, nus student welfare 0 | n/a | Core: Student Welfare Cell |
| NEW /history | nus history | 320 | nus founded 20, nus 1949 0, nus university of malaya 0 | LOW | High for brand, but "nus history" means the university: write it as NUSSU history and link to NUS |
| NEW /faq | nussu | 320 | nus su 170, nus students union 140, nussu president 30, nus student council 10, nus student union 10 | LOW | Brand queries |
| NEW /events | nus events | 210 | nus career fest 320, nus arts fest 70, nus ihg 20, nus event calendar 10, nus inter faculty games 10 | LOW | Medium: career fest ownership unknown |
| NEW /get-involved | nus volunteer | 50 | nus student ambassador 20, nus community service 10, nus student leader 0 | LOW | High: Student Life Cell recruitment |
| / (home) | nussu | 320 | nus students union 140 | LOW | Exists |
| /work/rag-flag (enrich) | nus rag | 390 | nus rag and flag 110, nus rag and flag 2026 90, nus rag day 30, nus flag day 20 | LOW | Flagship |
| /work/supernova (enrich) | nus supernova | 260 | supernova nus 210, supernova nus 2026 140 | LOW | Flagship |
| /work/student-life-fair (enrich) | nus student life fair | 110 | nus slf 40 | LOW | Flagship |
| /work/union-camp (enrich) | nus union camp | 20 | none | n/a | Flagship, tiny volume but a core NUSSU event |
| /campus-tour (keep) | nus campus tour | 110 | nus virtual tour 30, nus visitor centre 20 | LOW | Exists |

Combined demand if every new page ranks well: about 66,000 searches a month across the hall, YIH, calendar, campus,
Open House, hostel, support, CCA and orientation clusters (about 33,000 without the hall names and the calendar,
which are the least certain), against about 1,100 a month for the brand and event terms the site targets today
(nussu, nus supernova, nus rag, nus student life fair, nus campus tour). The volume is real but the
rank is not guaranteed against nus.edu.sg: hall names, YIH and Open House are the best bets because NUSSU has a
first-hand angle (it is the student voice, with photos, dates and plain tips).

## Hub and spoke

- Hub /halls links to each hall's section and to /hostels, /clubs and /freshman-guide. Spokes: one section per hall now,
  one page per hall later when NUSSU has facts (hall pages would take eusoff hall, sheares hall and kent ridge hall,
  about 5,400 each).
- Hub /clubs links to the 14 constituent clubs (names from /about), to /work/student-life-fair and /get-involved.
- Hub /freshman-guide links to /fop, /freshman, /work/union-camp, /work/rag-flag, /work/student-life-fair,
  /work/supernova, /halls, /open-house, /campus-guide, /student-support.
- Hub /student-support links to /welfare, /resources, /academic-calendar, /faq.
- /yusof-ishak-house links to /yih-reopening, /about (NUSSU team), /campus-guide and /clubs.
- Every spoke links back to its hub and to /about. /faq links to every new page.

## Keywords left out on purpose

| Keyword | Vol | Why |
|---|---|---|
| nus | 49,500 | Generic university term, owned by nus.edu.sg |
| national university of singapore (and variants) | 40,500 | Same |
| nus libraries | 22,200 | NUS Libraries owns it |
| kent ridge | 18,100 | Area term |
| student portal | 9,900 | Not NUSSU |
| nus law, nus medicine, nus engineering, nus dentistry | 6,600 to 880 | School and admissions intent |
| nus fees, nus acceptance rate, a-level requirements | 1,600 to 210 | Admissions intent |
| nus career fest | 320 | Kept only as a secondary on /events until ownership is confirmed |

## Gaps in the data

- No Semrush cross-check (not allowed for this job). Cross-check with Search Console after launch: nussu.net is
  already in GA4 (G-7RFLG1JT42). Use `gsc.mjs queries nussu.net` once the property is confirmed.
- Single-seed idea calls returned mostly the seeds. The Planner returned few related ideas for "nus ..." seeds, which is
  itself a sign of a small keyword space.
- Chinese and Malay queries (for example "新加坡国立大学学生会") were not pulled. Singapore EN only, as briefed.

## Addendum: entity and extra pages (3 Dec 2026)

83 entity keywords and 68 event and topic keywords were pulled (`keywords.csv`, sources "historical-metrics-2" and "-3").

| Group | Findings |
|---|---|
| Halls | nus kent ridge hall 5,400, nus raffles hall 1,900, eusoff hall 5,400, sheares hall 5,400, king edward vii hall 2,900, nus temasek hall 140. Hall pages are supported |
| Houses | nus houses 720, nus valour house 480, helix, lighthouse, pioneer 110 to 140 each. Not NUSSU bodies, so held |
| Colleges | nus rc4 140, nus tembusu 140, nus rvrc 110, cape and CAPT below floor |
| Clubs | nus cde club 320, nus computing club 70, nus sports club 70, nus science club 30, nus law club 30, nus community service club 30, nus business club 10, others below floor |
| Committees | the ridge nus 880 (+ nus the ridge 210), nus bizcom 10, nussu welfare 10 |
| Events | nus career fest 590 (2026) and 320, nus career fair 480, nus arts festival 70, bizad charity run 50, kent ridge ministerial forum 20, nus inter faculty games 10, cde day 10. Too small to justify event sub-pages |
| Other | nus careers 5,400, nus internships 390 and nus alumni 390 (NUS-owned, skipped), nus sustainability 170, nus student feedback 30, nus partnerships 10, nus room booking 50 |
