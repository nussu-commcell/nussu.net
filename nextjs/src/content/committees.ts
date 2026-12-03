/**
 * NUSSU committees (hub /committees). Shape follows content-plan section 13, plus `cell`, `led` and `faq`.
 * Facts come from nussu.net/about and the pages listed in `sources`. Entries are `verified: false` because their
 * facts were read from search excerpts. The Videography & Photography Committee has no page yet (on hold).
 * `todo` lists what NUSSU still has to confirm; it is never rendered.
 */
export type Sourced = { text: string; source: string };
export type Link = { label: string; url: string };

export type Committee = {
  hub: "committees";
  slug: string;
  name: string;
  short: string;
  kind: "NUSSU committee";
  /** Who it is for, plain words. */
  serves: string;
  /** The cell it sits under, as in the President's message on the About page. */
  cell: string;
  /** Who leads it, or null when the About page does not say. */
  led: string | null;
  intro: string;
  facts: Sourced[];
  /** Event pages under /work that this committee runs. */
  events: string[];
  links: Link[];
  join: string;
  keyword: { primary: string; volume: number | null };
  related: string[];
  faq: { q: string; a: string }[];
  /** Logo file in /public/framer (the committee's Instagram picture, as on the About page). */
  logo: string;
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
    sources: [ABOUT, "https://nussu.net/work/exam-welfare-pack", "https://nussu.net/work/freshman-welfare-gift", "https://nussu.net/yih-reopening"],
    todo: ["Recruitment dates and roles", "2026/27 pack dates"],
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
    led: "Student Life Secretary",
    intro:
      "NUSSU Student Life is the committee behind the biggest events of the NUS year. It sits under the Student Life Cell and is led by the Student Life Secretary.",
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
    links: [
      { label: "Instagram @nusstudentlife", url: "https://www.instagram.com/nusstudentlife/" },
      { label: "Student Life Secretary", url: "mailto:studentlifesec@u.nus.edu" },
    ],
    join: "Recruitment for Union Camp and Supernova runs each year. For the 47th term it opened through a form linked on the About page. Follow @nusstudentlife on Instagram for the next call.",
    keyword: { primary: "nus student life", volume: 40 },
    related: ["student-welfare", "bizcom", "the-ridge"],
    faq: [
      { q: "What is the Student Life Cell?", a: "It is the part of NUSSU that plans the biggest events of the NUS year, including Union Camp and Supernova." },
      { q: "Who can take part?", a: "Freshmen and undergraduates across NUS. See [Get involved](/get-involved) for ways to join." },
      { q: "Where do I meet student groups?", a: "At the [Student Life Fair](/work/student-life-fair), where student organisations run booths and recruit members." },
    ],
    logo: "qEdNPUSHEnVKEKPUAIEP9OsiyHw.jpg",
    sources: [ABOUT, "https://osa.nus.edu.sg/naa/naa-recipients/", "https://nussu.net/yih-reopening", "https://nussu.net/work/union-camp"],
    todo: ["48th term recruitment dates", "Committee sizes"],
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
      { text: "The External Cell is led by the Vice-President (External).", source: ABOUT },
    ],
    events: [],
    links: [
      { label: "Instagram @nussubizcom", url: "https://www.instagram.com/nussubizcom/" },
      { label: "Vice-President (External)", url: "mailto:vicepresident.ext@u.nus.edu" },
    ],
    join: "Follow @nussubizcom on Instagram for giveaways and calls for new members.",
    keyword: { primary: "nus bizcom", volume: 10 },
    related: ["student-welfare", "student-life", "the-ridge"],
    faq: [
      { q: "What is BizCom?", a: "The NUSSU Business Committee works with sponsors to bring freebies and perks to NUS students." },
      { q: "Who can take part?", a: "NUS undergraduates who want sponsor perks and giveaways can follow @nussubizcom. See [Get involved](/get-involved) to join the team." },
      { q: "How can a business work with NUSSU?", a: "Read [Partnerships](/partnerships) and write to the Vice-President (External)." },
    ],
    logo: "IfmlJ0FkDelq2z4qiFxkjNbCfE.jpg",
    sources: [ABOUT],
    todo: ["Current sponsors and how a business can partner (no rate card until NUSSU supplies one)", "Recruitment window"],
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
    ],
    events: [],
    links: [
      { label: "Website theridge.sg", url: "https://theridge.sg/" },
      { label: "Instagram @nussutheridge", url: "https://www.instagram.com/nussutheridge/" },
      { label: "Past issues on Issuu", url: "https://issuu.com/nussutheridge" },
    ],
    join: "Follow @nussutheridge on Instagram for calls for writers, editors and designers.",
    keyword: { primary: "the ridge nus", volume: 880 },
    related: ["student-life", "student-welfare", "bizcom"],
    faq: [
      { q: "What is The Ridge?", a: "The Ridge is the student publication under NUSSU, a student life magazine since AY23/24." },
      { q: "Where can I read it?", a: "Past issues are on [Issuu](https://issuu.com/nussutheridge)." },
      { q: "Who can take part?", a: "NUS students who read and write about student life. See [Get involved](/get-involved) for other ways in." },
    ],
    logo: "UK3ntgyQzsfw1odDoLboyuauIKM.jpg",
    sources: [
      "https://theridge.sg/2022/02/06/behind-the-pages-a-look-into-our-student-publications/",
      "https://theridge.sg/?p=45383",
      "https://issuu.com/nussutheridge",
      ABOUT,
    ],
    todo: ["Current editorial team and issue (nothing newer than AY23/24 found)", "Whether theridge.sg is still active", "Which Executive Committee role oversees it"],
    seo: {
      title: "NUSSU The Ridge",
      description: "The Ridge is the NUSSU student life magazine. Find past issues, and how to write, edit or design for it.",
    },
    verified: false,
    updated: "2026-12-03",
  },
];

export const committeeBySlug = (slug: string) => committees.find((c) => c.slug === slug);
export const relatedCommittees = (slug: string) =>
  (committeeBySlug(slug)?.related ?? []).map((s) => committeeBySlug(s)).filter((c): c is Committee => Boolean(c));
