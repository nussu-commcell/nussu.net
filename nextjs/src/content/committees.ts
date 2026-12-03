/**
 * NUSSU committees (hub /committees). Shape follows content-plan section 13, plus `cell`, `led` and `faq`.
 * Facts come from nussu.net/about and the pages listed in `sources`. Entries are `verified: false` because their
 * facts were read from search excerpts. The Videography & Photography Committee has no page yet (on hold).
 * The six NUSSU units (ISR, commIT, ARCEU, Global Relations, NVE, Special Projects) sit in the same array with kind "NUSSU unit".
 * `todo` lists what NUSSU still has to confirm; it is never rendered.
 */
export type Sourced = { text: string; source: string };
export type Link = { label: string; url: string };

export type Committee = {
  hub: "committees";
  slug: string;
  name: string;
  short: string;
  kind: "NUSSU committee" | "NUSSU unit";
  /** Who it is for, plain words. */
  serves: string;
  /** The cell it sits under, as in the President's message on the About page. Null when no source says. */
  cell: string | null;
  /** Who leads it, or null when the About page does not say. */
  led: string | null;
  /** Who oversees it when it has no cell (confirmed by NUSSU Communications, 3 Dec 2026). */
  overseenBy?: string;
  intro: string;
  facts: Sourced[];
  /** Event pages under /work that this committee runs. */
  events: string[];
  links: Link[];
  join: string;
  keyword: { primary: string; volume: number | null };
  related: string[];
  faq: { q: string; a: string }[];
  /** Logo file in /public/framer (the committee's Instagram picture, as on the About page). Null for units without one. */
  logo: string | null;
  /**
   * Dated items. `codes` are weekly email issue codes (DDMMYY) that carry the item; `via` is an official NUSSU
   * Telegram or Instagram source in the form "Telegram <chat>, <date>" (public posts only, no private chat text).
   */
  activity?: { text: string; codes?: string[]; via?: string }[];
  sources: string[];
  todo: string[];
  seo: { title: string; description: string };
  verified: false;
  updated: string;
};

/** Event cards used on committee pages: label, one line (from the sourced event pages) and the Work slug. */
export const EVENT_LINES: Record<string, { label: string; text: string }> = {
  "union-camp": { label: "Union Camp", text: "One of the largest inter-faculty camps at NUS, planned for incoming freshmen." },
  supernova: { label: "Supernova", text: "An annual outdoor music and dance event, organised with the Cultural Activities Club." },
  "student-life-fair": { label: "Student Life Fair", text: "Student organisations set up booths to show their work and recruit new members." },
  "rag-flag": { label: "RAG & Flag", text: "NUSSU's annual charity event, raising funds for the Community Chest." },
  "exam-welfare-pack": { label: "Exam Welfare Pack", text: "Free packs for students, sent to the 10 major faculties to hand out." },
  "freshman-welfare-gift": { label: "Freshman Welfare Gift", text: "A free T-shirt for freshmen, claimed with an NUS admin card." },
};

const ABOUT = "https://nussu.net/about";
const TG = "Telegram";
const bc = (code: string) => `https://nussuwebsite-broadcast.netlify.app/${code}`;

export const committees: Committee[] = [
  {
    hub: "committees",
    slug: "student-welfare",
    name: "NUSSU Student Welfare",
    short: "Welfare",
    kind: "NUSSU committee",
    serves: "All full-time NUS undergraduates",
    cell: "Welfare Cell",
    led: "Student Welfare Secretary",
    intro:
      "NUSSU Student Welfare is the committee behind the free packs, workshops and funds that NUSSU gives to students. It sits under the Welfare Cell and is led by the Student Welfare Secretary.",
    facts: [
      {
        text: "NUSSU Welfare Projects is a subcommittee under the Welfare Cell. It plans activities for physical, mental and social wellbeing, from treasure hunts to midterm welfare and wellness workshops.",
        source: ABOUT,
      },
      {
        text: "The Exam Welfare Pack goes to the 10 major faculties for onward distribution. The edition described held food, cosmetics and e-vouchers.",
        source: "https://nussu.net/work/exam-welfare-pack",
      },
      {
        text: "The Freshman Welfare Gift is a free T-shirt, claimed with an NUS admin card.",
        source: "https://nussu.net/work/freshman-welfare-gift",
      },
      {
        text: "At the Yusof Ishak House reopening, Welfare Cell members ran a booth about ongoing initiatives, with a trivia game.",
        source: "https://nussu.net/yih-reopening",
      },
    ],
    events: ["exam-welfare-pack", "freshman-welfare-gift"],
    activity: [
      { text: "Exam Perk-Me-Ups at the NUSSU Students' Lounge on Level 4 of Yusof Ishak House, with coffee, tea, Milo and snacks, on 21 and 23 April 2026.", via: `${TG} NUSSU Student Welfare, 21 and 23 Apr 2026` },
      { text: "The annual Back to School event on 2 September 2026, 11am to 4pm at UTown Town Plaza, with booths from clubs and NUS offices such as the University Health Centre. Earlier editions ran on 30 August 2024 and 25 August 2025.", via: `${TG} NUSSU Student Welfare, 30 Aug 2026` },
      { text: "Exam welfare packs for the November 2026 exams held cleansers, a microfibre cloth, a notepad, drinks, snacks and sweets. Each faculty posted its own collection dates and venues.", via: `${TG} NUSSU Student Welfare, 11 Nov 2026` },
      { text: "Welfare Projects also ran a skincare giveaway with Anua on Instagram, open to NUS students until 23 September 2026.", via: `${TG} NUSSU Student Welfare, 11 Sep 2026` },
      { text: "The 48th Welfare Exco recruited until 25 October 2026, using NUSSU's shared Exco form with the Student Welfare Cell as the choice.", via: `${TG} NUSSU Student Welfare, 17 Oct 2026` },
    ],
    links: [
      { label: "Instagram @nussuwelfare", url: "https://www.instagram.com/nussuwelfare/" },
      { label: "Student Welfare Secretary", url: "mailto:nussu.studentwelfaresec@u.nus.edu" },
    ],
    join: "Follow @nussuwelfare on Instagram for welfare events and calls for new members.",
    keyword: { primary: "nussu welfare", volume: 10 },
    related: ["student-life", "bizcom", "the-ridge"],
    faq: [
      { q: "What is the Welfare Cell?", a: "It is the part of NUSSU that plans welfare projects for students, such as the Exam Welfare Pack and the Freshman Welfare Gift." },
      { q: "Who can take part?", a: "NUSSU Student Welfare serves all full-time NUS undergraduates. See [Get involved](/get-involved) for ways to join the team." },
      { q: "Where do I find help beyond NUSSU?", a: "The [Student Support](/student-support) guide lists funds, health and counselling services across NUS." },
    ],
    logo: "x9aOPvXkt69JUgIFEksI7Ffl31k.jpg",
    sources: [ABOUT, "https://nussu.net/work/exam-welfare-pack", "https://nussu.net/work/freshman-welfare-gift", "https://nussu.net/yih-reopening", "Telegram NUSSU Student Welfare, 21 Apr to 11 Nov 2026"],
    todo: ["2026/27 pack dates"],
    seo: {
      title: "NUSSU Student Welfare",
      description: "NUSSU Student Welfare runs the Exam Welfare Pack, the Freshman Welfare Gift and wellbeing projects for NUS undergraduates.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "student-life",
    name: "NUSSU Student Life",
    short: "Student Life",
    kind: "NUSSU committee",
    serves: "Freshmen and undergraduates across NUS",
    cell: "Student Life Cell",
    led: "Vice-President (Student Life)",
    intro:
      "NUSSU Student Life is the committee behind the biggest events of the NUS year. It sits under the Student Life Cell and is led by the Vice-President (Student Life), listed on the About page as the Student Life Secretary.",
    facts: [
      {
        text: "The President's message says the Student Life Cell recruits for Union Camp and Supernova, some of the largest interfaculty events in NUS.",
        source: ABOUT,
      },
      {
        text: "NUSSU runs RAG & Flag, the Student Life Fair and the Open House Student Village. OSA's achievement awards list separate NUSSU committees for the freshmen orientation camp, RAG & Flag, the Student Life Fair and Supernova.",
        source: "https://osa.nus.edu.sg/naa/naa-recipients/",
      },
      {
        text: "At the Yusof Ishak House reopening, Student Life Cell members ran a booth to hear what students want from future events.",
        source: "https://nussu.net/yih-reopening",
      },
    ],
    events: ["union-camp", "supernova", "student-life-fair", "rag-flag"],
    activity: [
      { text: "Union Camp 2024 (Camp Elementa) ran from 12 to 15 July 2024 over four days and two nights, with a beach day at Sentosa. Fees were $60 with accommodation and $55 without.", via: `${TG} NUSSU Union Camp '24, 27 May 2024` },
      { text: "Union Camp 2025 (Camp Fortuna) ran from 11 to 13 July 2025, three days and two nights at NUS, at $60 with an overnight stay and $55 without. Sign-ups closed on 12 June 2025, five days early, because of demand.", via: `${TG} NUSSU Union Camp '25, 18 May and 12 Jun 2025` },
      { text: "Student Life Fair ran on 11 and 12 August 2022, 17 and 18 August 2023, 14 to 16 August 2024, 13 and 14 August 2025 and 12 and 13 August 2026. The 2024 fair had close to 200 CCAs, and NUSSU gave out free welfare packs in 2023, 2024 and 2026.", via: `${TG} NUSSU Student Life Fair channel, 2022 to 2024, and Student Life Cell, 12 Aug 2026` },
      { text: "Supernova ran at UTown Green on 16 August 2024, 15 August 2025 and 14 August 2026, with 15 finalists chosen after live auditions in both 2025 and 2026. In 2026 the Inter-faculty Games opening was part of the evening.", via: `${TG} NUS Supernova, 2024 to 2026` },
      { text: "Special Projects ran Valentine's Day on 11 February 2025, Movie Under the Stars on 4 April 2025 and HallowNUS, NUS's first campus-wide Halloween celebration, on 30 October 2026 at Town Plaza.", via: `${TG} NUSSU Student Life Cell, 24 to 30 Oct 2026` },
      { text: "Student Life Cell 26/27 recruitment is open until 13 December 2026, on a rolling basis, through the link on @nusstudentlife.", via: `${TG} NUSSU Student Life Cell, 23 Nov 2026` },
    ],
    links: [
      { label: "Instagram @nusstudentlife", url: "https://www.instagram.com/nusstudentlife/" },
      { label: "Vice-President (Student Life)", url: "mailto:studentlifesec@u.nus.edu" },
    ],
    join: "Student Life Cell 26/27 recruitment is open until 13 December 2026, on a rolling basis, with a form and a roles list on @nusstudentlife. Recruitment for Union Camp and Supernova runs each year.",
    keyword: { primary: "nus student life", volume: 40 },
    related: ["student-welfare", "bizcom", "the-ridge"],
    faq: [
      { q: "What is the Student Life Cell?", a: "It is the part of NUSSU that plans the biggest events of the NUS year, including Union Camp and Supernova." },
      { q: "Who can take part?", a: "Freshmen and undergraduates across NUS. See [Get involved](/get-involved) for ways to join." },
      { q: "Where do I meet student groups?", a: "At the [Student Life Fair](/work/student-life-fair), where student organisations run booths and recruit members." },
    ],
    logo: "qEdNPUSHEnVKEKPUAIEP9OsiyHw.jpg",
    sources: [ABOUT, "https://osa.nus.edu.sg/naa/naa-recipients/", "https://nussu.net/yih-reopening", "https://nussu.net/work/union-camp"],
    todo: ["Committee sizes", "Union Camp 2026 dates in Telegram (the site uses the same dates as 2025)"],
    seo: {
      title: "NUSSU Student Life",
      description: "NUSSU Student Life plans Union Camp, Supernova, the Student Life Fair and RAG & Flag, the biggest events of the NUS year.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "bizcom",
    name: "NUSSU Business Committee",
    short: "BizCom",
    kind: "NUSSU committee",
    serves: "NUS undergraduates who want sponsor perks and giveaways",
    cell: "External Cell",
    led: "Vice-President (External)",
    intro:
      "The NUSSU Business Committee, BizCom, works with sponsors to bring freebies and perks to NUS students. It sits under the External Cell, led by the Vice-President (External).",
    facts: [
      { text: "The President's message says BizCom engages sponsors to provide freebies and hosts online giveaways.", source: ABOUT },
      { text: "The External Cell is led by the Vice-President (External). NUSSU has confirmed that BizCom sits under the External Cell.", source: ABOUT },
    ],
    events: [],
    activity: [
      { text: "NUSSU calls BizCom the sponsorship wing of @mynussu. It posts perk series each term, such as Back to Sem, Mid-Term Perks, Perk Me Up, an Exam Edition and a Summer Edition, with giveaways and promo codes for NUS students.", via: `${TG} NUSSU Official Channel, 24 Apr 2025` },
      { text: "The perks list is at bit.ly/nusperks and BizCom posts on Telegram at @NUSSUBIZCOM. Every post says partner names and logos do not imply NUS or NUSSU endorsement.", via: `${TG} NUSSU BizCom, 2025 to 2026` },
      { text: "Outreach Day ran on 15 April 2026 at UTown, with free bubble tea for a short survey.", via: `${TG} NUSSU BizCom, 14 Apr 2026` },
      { text: "SPARKFEST opened the 2026 academic year on 2 September 2026, 10:30am to 6pm at UTown Town Plaza, with deals, giveaways and sponsor booths.", via: `${TG} NUSSU BizCom, 26 Aug 2026` },
      { text: "BizCom recruits Secretary-Treasurer, Corporate Partnership Head, Publicity Head and Strategic Relations Head, plus executives, until 10 December 2026 on a rolling basis.", via: `${TG} NUSSU BizCom, 24 Nov 2026` },
    ],
    links: [
      { label: "Instagram @nussubizcom", url: "https://www.instagram.com/nussubizcom/" },
      { label: "Telegram @NUSSUBIZCOM", url: "https://t.me/NUSSUBIZCOM" },
      { label: "Student perks", url: "https://bit.ly/nusperks" },
      { label: "Vice-President (External)", url: "mailto:vicepresident.ext@u.nus.edu" },
    ],
    join: "BizCom is recruiting until 10 December 2026, on a rolling basis, for main committee and sub-committee roles. Follow @nussubizcom on Instagram and Telegram for giveaways and calls.",
    keyword: { primary: "nus bizcom", volume: 10 },
    related: ["student-welfare", "student-life", "the-ridge"],
    faq: [
      { q: "What is BizCom?", a: "The NUSSU Business Committee works with sponsors to bring freebies and perks to NUS students." },
      { q: "Who can take part?", a: "NUS undergraduates who want sponsor perks and giveaways can follow @nussubizcom. See [Get involved](/get-involved) to join the team." },
      { q: "How can a business work with NUSSU?", a: "Read [Partnerships](/partnerships) and write to the Vice-President (External)." },
    ],
    logo: "IfmlJ0FkDelq2z4qiFxkjNbCfE.jpg",
    sources: [ABOUT, "Telegram NUSSU BizCom, Nov 2024 to Nov 2026", "Telegram NUSSU Official Channel, 24 Apr 2025"],
    todo: ["How a business can partner (no rate card until NUSSU supplies one)"],
    seo: {
      title: "NUSSU Business Committee",
      description: "The NUSSU Business Committee, BizCom, works with sponsors to bring freebies and perks to NUS students.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "the-ridge",
    name: "NUSSU The Ridge",
    short: "The Ridge",
    kind: "NUSSU committee",
    serves: "NUS students who read and write about student life",
    cell: "Student publication",
    led: null,
    overseenBy: "Communications Director",
    intro:
      "The Ridge is the student publication under NUSSU. It describes itself as NUS's largest student-led publication, and in AY23/24 it became a student life magazine.",
    facts: [
      {
        text: "The Ridge says it was started by NUSSU's Publications Secretary as a newspaper-style outlet and later became a magazine.",
        source: "https://theridge.sg/2022/02/06/behind-the-pages-a-look-into-our-student-publications/",
      },
      {
        text: "It rebranded in AY23/24 as a student life magazine, with the first issue produced with NUSSU support.",
        source: "https://theridge.sg/?p=45383",
      },
      {
        text: "The Ridge says it relies on NUSSU financially to print copies for campus distribution.",
        source: "https://theridge.sg/2022/02/06/behind-the-pages-a-look-into-our-student-publications/",
      },
      { text: "Past issues are on Issuu.", source: "https://issuu.com/nussutheridge" },
      { text: "NUSSU has confirmed that the Communications Director oversees The Ridge.", source: ABOUT },
    ],
    events: [],
    activity: [
      { text: "The Ridge calls itself the largest student-run publication in NUS and puts out two free magazines a year. Copies are at Central Library Level 1, CLB Level 1 and the NUSSU Student Lounge in Yusof Ishak House.", via: `${TG} NUSSU The Ridge, 24 Jul 2026` },
      { text: "The spring magazine In Transit launched online in March 2025 with a print booth on 12 March 2025. The AY25/26 fall magazine, Ta Da-Da!, came out in April 2026, and the issue Yeast went online at theridge.sg on 23 August 2026.", via: `${TG} NUSSU The Ridge, Mar 2025 to Aug 2026` },
      { text: "It ran an Adobe Illustrator workshop on 18 March 2026 at the NUSSU Student Lounge, and opened feature-writing and Illustrator workshops to all NUS students in autumn 2025.", via: `${TG} NUSSU The Ridge, 2 Mar 2026 and 5 Oct 2025` },
      { text: "Applications for AY26/27 closed on 28 August 2026 for writers, designers, marketers and website managers, after an extension. The Ridge ran booths at the Student Life Fair in 2023, 2025 and 2026.", via: `${TG} NUSSU The Ridge, 10 to 28 Aug 2026` },
    ],
    links: [
      { label: "Website theridge.sg", url: "https://theridge.sg/" },
      { label: "Instagram @nussutheridge", url: "https://www.instagram.com/nussutheridge/" },
      { label: "Past issues on Issuu", url: "https://issuu.com/nussutheridge" },
    ],
    join: "Applications for AY26/27 closed on 28 August 2026. Follow @nussutheridge on Instagram and the magazine's Telegram channel for the next call for writers, designers, marketers and website managers.",
    keyword: { primary: "the ridge nus", volume: 880 },
    related: ["student-life", "student-welfare", "bizcom"],
    faq: [
      { q: "What is The Ridge?", a: "The Ridge is the student publication under NUSSU, a student life magazine since AY23/24." },
      { q: "Where can I read it?", a: "Issues go online at [theridge.sg](https://theridge.sg/) and past issues are on [Issuu](https://issuu.com/nussutheridge). Free print copies are at Central Library Level 1, CLB Level 1 and the NUSSU Student Lounge." },
      { q: "Who can take part?", a: "NUS students who read and write about student life. See [Get involved](/get-involved) for other ways in." },
    ],
    logo: "UK3ntgyQzsfw1odDoLboyuauIKM.jpg",
    sources: [
      "https://theridge.sg/2022/02/06/behind-the-pages-a-look-into-our-student-publications/",
      "https://theridge.sg/?p=45383",
      "https://issuu.com/nussutheridge",
      ABOUT,
      "Telegram NUSSU The Ridge, Feb 2025 to Aug 2026",
    ],
    todo: ["Current editorial team"],
    seo: {
      title: "NUSSU The Ridge",
      description: "The Ridge is the NUSSU student life magazine. Find past issues, and how to write, edit or design for it.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  // NUSSU units, confirmed as NUSSU bodies by NUSSU Communications on 3 Dec 2026. Facts come from the weekly emails (`activity`).
  {
    hub: "committees",
    slug: "isr",
    name: "NUSSU International Students' Relations",
    short: "ISR",
    kind: "NUSSU unit",
    serves: "International and local students who want to meet each other",
    cell: null,
    led: null,
    intro: "International Students' Relations (ISR) is the NUSSU body that bridges local and international students at NUS. NUSSU has confirmed it as one of its bodies.",
    facts: [
      { text: "ISR recruits an organising committee every August, open to local and international students.", source: ABOUT },
      {
        text: "Its programmes: the International Students' Buddy Programme, Culture Connect (beach day, picnic), Global Cultural Festival, International Students' Day, welfare packs and food workshops.",
        source: ABOUT,
      },
    ],
    events: [],
    links: [{ label: "Instagram @nussuisr", url: "https://www.instagram.com/nussuisr" }],
    join: "ISR recruits committee members each August, open to local and international students. Follow @nussuisr on Instagram for the call.",
    keyword: { primary: "nus buddy programme", volume: 10 },
    related: ["special-projects", "student-life", "student-welfare"],
    faq: [
      { q: "What is ISR?", a: "International Students' Relations is the NUSSU body that bridges local and international students at NUS." },
      { q: "Who can take part?", a: "International and local students who want to meet each other. See [Get involved](/get-involved) for more ways to join NUSSU." },
      { q: "How does the Buddy Programme work?", a: "ISR takes sign-ups in June and July, to 14 July in 2025 and to 11 July in 2026. Follow @nussuisr on Instagram for the next one." },
    ],
    logo: null,
    activity: [
      { text: "The My Super Sidekick series in spring 2024: a scavenger hunt at Fort Canning on 16 March and a picnic at Marina Barrage on 7 April.", codes: ["040324", "250324"] },
      { text: "International Students' Day on 2 April 2024 at UTown, with cultural booths, and an international students' welfare pack on 16 April 2024 at UTown Foyer.", codes: ["010424", "080424"] },
      {
        text: "Culture Connect beach days on 8 February 2025 and 7 February 2026, Global Cultural Festival on 19 March 2025 and 26 March 2026 at UTown Plaza, a picnic day on 29 March 2025 and Flavours Without Border on 27 March 2026.",
        codes: ["270125", "170325", "280126", "230326"],
      },
      { text: "The Buddy Programme took sign-ups in 2024, 2025 (to 14 July) and 2026 (to 11 July).", codes: ["080724", "090625", "150626"] },
      { text: "Buddy Programme events in the 2026 term: an Amazing Race on Saturday 12 September 2026, 10am to 2:30pm, and the Buddy Boo-tique Halloween craft event on 31 October 2026 at the Stephen Riady Centre. Both are for matched buddies.", via: `${TG} NUSSU ISR Channel, 3 Sep and 21 Oct 2026` },
      { text: "Picnic Day ran on 22 March 2026 at Marina Barrage, 3:30pm to 6:30pm, as the second Culture Connect event of the year, and the Global Cultural Festival on 26 March 2026 ran from 10am to 4pm at UTown Town Plaza.", via: `${TG} NUSSU ISR Channel, 9 and 23 Mar 2026` },
      { text: "ISR recruits project, welfare and publicity executives each August. AY26/27 applications closed on 26 August 2026 and were open to local and international full-time undergraduates.", via: `${TG} NUSSU ISR Channel, 12 to 23 Aug 2026` },
    ],
    sources: [ABOUT, ...[ "040324", "250324", "010424", "080424", "270125", "170325", "280126", "230326", "080724", "090625", "150626"].map(bc), "Telegram NUSSU ISR Channel, Aug 2024 to Oct 2026"],
    todo: ["Which cell ISR sits under"],
    seo: {
      title: "NUSSU International Students' Relations",
      description: "International Students' Relations (ISR) is the NUSSU body behind the Buddy Programme, Culture Connect and the Global Cultural Festival.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "commit",
    name: "NUSSU Committee for Information Technology",
    short: "commIT",
    kind: "NUSSU unit",
    serves: "NUS students who want IT and design skills",
    cell: null,
    led: null,
    intro: "The NUSSU Committee for Information Technology, commIT, runs skills workshops and tech events for NUS students. NUSSU has confirmed it as one of its bodies.",
    facts: [
      {
        text: "In 2024 it ran free beginner workshops in Photoshop, Illustrator, Premiere Pro and HTML, a three-day Photoshop camp (Cyberia 2024) and, with NUS IT, a sponsored SailPoint cyber-security certification programme.",
        source: ABOUT,
      },
      { text: "In 2026 it ran an AI hackathon with Agnes AI on 5 April.", source: ABOUT },
    ],
    events: [],
    links: [{ label: "Instagram @nussucommit", url: "https://www.instagram.com/nussucommit" }],
    join: "Follow @nussucommit on Instagram and its Telegram blast for workshops and calls for new members.",
    keyword: { primary: "nus hackathon", volume: 70 },
    related: ["isr", "special-projects", "student-life"],
    faq: [
      { q: "What is commIT?", a: "The NUSSU Committee for Information Technology runs skills workshops and tech events for NUS students." },
      { q: "Who can take part?", a: "NUS students who want IT and design skills. See [Get involved](/get-involved) for more ways to join NUSSU." },
      { q: "What has commIT run?", a: "Free Adobe and HTML workshops, the Cyberia Photoshop camp in 2024 and an AI hackathon with Agnes AI in April 2026." },
    ],
    logo: null,
    activity: [
      {
        text: "Cyberia 2024 was a three-day Photoshop camp for $30. Free Adobe Illustrator, Photoshop and Premiere Pro workshops ran on 17 February 2024 and HTML workshops on 6 April 2024.",
        codes: ["220124", "120224", "190224", "010424"],
      },
      { text: "A Telegram blast launched in March 2024. The AI hackathon with Agnes AI took place on 5 April 2026.", codes: ["110324", "300326"] },
    ],
    sources: [ABOUT, ...["220124", "120224", "190224", "010424", "110324", "300326"].map(bc)],
    todo: ["Whether commIT is still active (the last email item is April 2026)", "Which cell it sits under"],
    seo: {
      title: "NUSSU commIT",
      description: "The NUSSU Committee for Information Technology, commIT, runs skills workshops, a Photoshop camp and hackathons for NUS students.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "arceu",
    name: "NUSSU Alumni Relations & Community Engagement Unit",
    short: "ARCEU",
    kind: "NUSSU unit",
    serves: "NUS students who want to meet alumni and the community",
    cell: "External Cell",
    led: null,
    intro:
      "The Alumni Relations & Community Engagement Unit (ARCEU) connects students with alumni and the wider community. It is one of four units of NUSSU's External Cell, and NUSSU has confirmed it as one of its bodies.",
    facts: [
      { text: "It ran the HDB MyNiceHome roadshow on 17 and 18 April 2024 at UTown Plaza.", source: bc("010424") },
      { text: "It hosted a dialogue with Minister Desmond Lee and the HDB CEO on 26 March 2025.", source: bc("240325") },
      { text: "Trek and Connect 2026 put students with alumni at the Botanic Gardens on 7 and 28 March 2026.", source: bc("230226") },
    ],
    events: [],
    links: [],
    join: "The External Cell recruits heads and executives each autumn.",
    keyword: { primary: "nus alumni", volume: 390 },
    related: ["global-relations", "bizcom", "nve"],
    faq: [
      { q: "What is ARCEU?", a: "The Alumni Relations & Community Engagement Unit connects students with alumni and the wider community." },
      { q: "Which cell is it in?", a: "The External Cell, led by the Vice-President (External). BizCom and the [Global Relations Unit](/committees/global-relations) sit there too." },
      { q: "Who can take part?", a: "NUS students who want to meet alumni and the community. See [Get involved](/get-involved) for more ways to join NUSSU." },
    ],
    logo: null,
    activity: [
      {
        text: "HDB MyNiceHome roadshow (17 and 18 April 2024), a dialogue with Minister Desmond Lee (26 March 2025) and Trek and Connect (7 and 28 March 2026).",
        codes: ["010424", "240325", "230226"],
      },
      {
        text: "In the 46th term the unit sat in the Relations Cell with the Global Relations Unit, Training & Development and the Business Committee. The 2025 recruitment names the same four units as the External Cell.",
        codes: ["041124", "101125"],
      },
    ],
    sources: [ABOUT, ...["010424", "240325", "230226", "041124", "101125"].map(bc)],
    todo: ["Socials"],
    seo: {
      title: "NUSSU Alumni Relations Unit (ARCEU)",
      description: "The Alumni Relations & Community Engagement Unit (ARCEU) connects NUS students with alumni and the community, in NUSSU's External Cell.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "global-relations",
    name: "NUSSU Global Relations Unit",
    short: "GRU",
    kind: "NUSSU unit",
    serves: "NUS student leaders and students interested in global affairs",
    cell: "External Cell",
    led: null,
    intro:
      "The Global Relations Unit (GRU) leads NUSSU's global engagement and student leader exchanges. It is one of four units of the External Cell, and NUSSU has confirmed it as one of its bodies.",
    facts: [
      { text: "The recruitment post says the unit leads NUS's global engagement and student leader exchanges.", source: bc("041124") },
      { text: "In February 2025 it hosted a session with a UN speaker on how the UN shapes global policy affecting ASEAN.", source: bc("170225") },
    ],
    events: [],
    links: [],
    join: "The External Cell recruits heads and executives each autumn.",
    keyword: { primary: "nus student leaders", volume: null },
    related: ["arceu", "bizcom", "nve"],
    faq: [
      { q: "What is the Global Relations Unit?", a: "The Global Relations Unit leads NUSSU's global engagement and student leader exchanges." },
      { q: "Which cell is it in?", a: "The External Cell, led by the Vice-President (External). See [ARCEU](/committees/arceu) and [BizCom](/committees/bizcom) for its neighbours." },
      { q: "Who can take part?", a: "NUS student leaders and students interested in global affairs. See [Get involved](/get-involved) for more ways to join NUSSU." },
    ],
    logo: null,
    activity: [
      { text: "Session with a UN speaker on global policy and ASEAN, February 2025.", codes: ["170225"] },
      { text: "The Relations Cell recruited heads and executives for its four units in November 2024.", codes: ["041124"] },
    ],
    sources: [ABOUT, ...["170225", "041124"].map(bc)],
    todo: ["Socials", "Other events (only one found in the emails)"],
    seo: {
      title: "NUSSU Global Relations Unit (GRU)",
      description: "The Global Relations Unit (GRU) leads NUSSU's global engagement and student leader exchanges, in the External Cell.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "nve",
    name: "NUSSU Venture Enterprise",
    short: "NVE",
    kind: "NUSSU unit",
    serves: "NUS students who want NUS-themed merchandise and design work",
    cell: null,
    led: null,
    intro: "NUSSU Venture Enterprise (NVE) makes NUS-themed merchandise from designs by students. NUSSU has confirmed it as one of its bodies.",
    facts: [
      { text: "In January 2024 NVE ran a design challenge: winners got free merchandise and 80% of presale profits.", source: bc("150124") },
      { text: "Students voted on the designs in April 2024, and presales of the first NVE collection opened in July 2024.", source: bc("080424") },
    ],
    events: [],
    links: [],
    join: "NVE announces its design challenges and presales in NUSSU's weekly emails.",
    keyword: { primary: "nus merchandise", volume: null },
    related: ["bizcom", "arceu", "special-projects"],
    faq: [
      { q: "What is NVE?", a: "NUSSU Venture Enterprise makes NUS-themed merchandise from designs by students." },
      { q: "Who can take part?", a: "NUS students who want NUS-themed merchandise and design work. Winners of the 2024 design challenge got free merchandise and 80% of presale profits." },
      { q: "Where do I hear about it?", a: "In NUSSU's weekly emails. Past issues are on the [blog](/blog)." },
    ],
    logo: null,
    activity: [
      { text: "Design challenge (January 2024), design voting with 10 free merchandise prizes (April 2024) and first collection presales (July 2024).", codes: ["150124", "080424", "150724"] },
    ],
    sources: [ABOUT, ...["150124", "080424", "150724"].map(bc)],
    todo: ["Socials and shop link", "Whether NVE is still running after 2024 (no later items)", "Which cell NVE sits under", "How to join"],
    seo: {
      title: "NUSSU Venture Enterprise (NVE)",
      description: "NUSSU Venture Enterprise (NVE) makes NUS-themed merchandise from designs by students, with design challenges and presales.",
    },
    verified: false,
    updated: "2026-12-03",
  },
  {
    hub: "committees",
    slug: "special-projects",
    name: "NUSSU Special Projects",
    short: "Special Projects",
    kind: "NUSSU unit",
    serves: "NUS students who enjoy campus events",
    cell: "Student Life Cell",
    led: null,
    intro: "NUSSU Special Projects plans one-off campus events. It sits under the Student Life Cell, and NUSSU has confirmed it as one of its bodies.",
    facts: [
      { text: "Valentine's Day 2025 was 'Connected Through Threads' on 11 February at UTown Foyer.", source: bc("100225") },
      { text: "Movie Under the Stars ran on 4 April 2025, in March 2026 for International Women's Day and on 15 April 2026 at YIH.", source: bc("020425") },
      { text: "HallowNUS, called NUS' first Halloween event, was planned for 30 October 2026 at Town Plaza.", source: bc("261026") },
      { text: "The 46th term's Student Life roles list Supernova under Special Projects.", source: ABOUT },
    ],
    events: ["supernova"],
    links: [{ label: "Telegram", url: "https://t.me/nussuspecialprojects" }],
    join: "Special Projects recruited in January 2026 and recruits volunteers for each event, such as the Halloween committee in September 2026. Follow its Telegram channel for the next call.",
    keyword: { primary: "nus movie under the stars", volume: null },
    related: ["isr", "commit", "student-life"],
    faq: [
      { q: "What is Special Projects?", a: "NUSSU Special Projects plans one-off campus events, from Valentine's Day to Movie Under the Stars and HallowNUS." },
      { q: "Which cell is it in?", a: "The Student Life Cell. See [NUSSU Student Life](/committees/student-life)." },
      { q: "Who can take part?", a: "NUS students who enjoy campus events. See [Get involved](/get-involved) for more ways to join NUSSU." },
    ],
    logo: null,
    activity: [
      { text: "Special Projects recruited in January 2026.", codes: ["040126", "120126", "140126"] },
      {
        text: "Events: Valentine's Day 2025, Movie Under the Stars (2025, March and April 2026) and HallowNUS (planned for 30 October 2026).",
        codes: ["100225", "020425", "160326", "130426", "261026"],
      },
      { text: "Valentine's Day 2025 ran from 6pm to 9:30pm at UTown Foyer, with a photobooth, crafts and treats. Movie Under the Stars on 4 April 2025 ran from 5pm to 9:30pm at UTown Green and UTown Foyer.", via: `${TG} NUSSU Student Life Fair channel, 11 Feb 2025, and NUSSU BizCom, 4 Apr 2025` },
      { text: "HallowNUS on Friday 30 October 2026, 5pm to 9pm at Town Plaza, had food booths, escape rooms, live performances, a photobooth, trick-or-treat prizes and a lucky draw, with NUS CCAs taking part.", via: `${TG} NUSSU Official Channel, 24 to 30 Oct 2026` },
    ],
    sources: [ABOUT, ...["040126", "120126", "140126", "100225", "020425", "160326", "130426", "261026"].map(bc), "Telegram NUSSU Official Channel, Oct 2026"],
    todo: ["Instagram handle"],
    seo: {
      title: "NUSSU Special Projects",
      description: "NUSSU Special Projects plans one-off campus events: Valentine's Day, Movie Under the Stars and HallowNUS. Part of the Student Life Cell.",
    },
    verified: false,
    updated: "2026-12-03",
  },
];

export const committeeBySlug = (slug: string) => committees.find((c) => c.slug === slug);
export const relatedCommittees = (slug: string) =>
  (committeeBySlug(slug)?.related ?? []).map((s) => committeeBySlug(s)).filter((c): c is Committee => Boolean(c));
