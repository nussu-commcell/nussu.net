// Halls of residence on the NUSSU Council. Facts come from docs/research/entities.json, each with a source URL.
// Leftover gaps stay in `todo` and are never rendered.
export type Hub = "halls" | "colleges" | "houses";
export type Sourced = { text: string; source: string };
export type Link = { label: string; url: string };

export type Entity = {
  hub: Hub;
  slug: string;
  name: string;
  short: string;
  kind: "hall of residence" | "residential college" | "house";
  serves: string;
  intro: string;
  /** What it is and does: specific to this body, one sentence each. */
  facts: Sourced[];
  /** Events and programmes that belong to this body. */
  flagship: Sourced[];
  /** Official links; only URLs found in a source. */
  links: Link[];
  join: string;
  keyword: { primary: string; volume: number | null };
  related: string[];
  /** /work/<slug> event pages. */
  events: string[];
  sources: string[];
  todo: string[];
  seo: { title: string; description: string };
  updated: string;
};

/** Intro without the closing "and a NUSSU associate body" clause, for cards and short lists. */
export const plainIntro = (s: string) => s.replace(/ and,? (as confirmed by NUSSU, )?a NUSSU associate body\.$/, ".");

export const OSA_OPTIONS = "https://osa.nus.edu.sg/accommodation/hostel-options/";
export const NUSSU_ABOUT = "https://nussu.net/about";
export const NUSSU_FRESHMAN = "https://nussu.net/freshman";

const UPDATED = "2026-12-03";

export const halls: Entity[] = [
  {
    hub: "halls",
    slug: "eusoff",
    name: "Eusoff Hall",
    short: "EH",
    kind: "hall of residence",
    serves: "residents of Eusoff Hall",
    intro: "Eusoff Hall (EH) is one of the six NUS halls of residence and a NUSSU associate body.",
    facts: [
      {
        text: "Eusoff Hall describes itself as a progressive residence with inclusive, stimulating and purposeful living-cum-learning programmes, and residents take part in co-curricular activities on purpose.",
        source: OSA_OPTIONS,
      },
      { text: "The hall has an Inter-Hall Games (IHG) co-convening committee.", source: "https://eusoff.nus.edu.sg/" },
    ],
    flagship: [{ text: "Inter-Hall Games", source: "https://eusoff.nus.edu.sg/" }],
    links: [
      { label: "OSA hall page", url: "https://nus.edu.sg/osa/eusoffhall" },
      { label: "Hall website", url: "https://eusoff.nus.edu.sg/" },
      { label: "Instagram", url: "https://www.instagram.com/eusoff_hall/" },
      { label: "Facebook", url: "https://www.facebook.com/EusoffHall" },
      { label: "Virtual tour", url: "https://www.nus.edu.sg/oam/virtual-tour/eusoff-hall/" },
    ],
    join: "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).",
    keyword: { primary: "eusoff hall", volume: 5400 },
    related: ["kent-ridge", "king-edward-vii", "raffles"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, "https://eusoff.nus.edu.sg/", "https://nus.edu.sg/osa/eusoffhall", NUSSU_ABOUT],
    todo: ["Location on campus and facilities", "Signature events and orientation camp name", "Room rates"],
    seo: {
      title: "Eusoff Hall",
      description: "Eusoff Hall (EH) at NUS: what the hall is, its culture, Inter-Hall Games, orientation and how to apply through OSA.",
    },
    updated: UPDATED,
  },
  {
    hub: "halls",
    slug: "kent-ridge",
    name: "Kent Ridge Hall",
    short: "KRH",
    kind: "hall of residence",
    serves: "residents of Kent Ridge Hall",
    intro: "Kent Ridge Hall (KRH) is one of the six NUS halls of residence and a NUSSU associate body.",
    facts: [
      {
        text: "Kent Ridge Hall aims to give residents a first-class, well-rounded university living experience.",
        source: OSA_OPTIONS,
      },
      { text: "Residents find opportunities in performing arts, sports and committees.", source: OSA_OPTIONS },
    ],
    flagship: [],
    links: [
      { label: "OSA hall page", url: "https://www.nus.edu.sg/osa/kentridgehall/home" },
      { label: "Instagram", url: "https://www.instagram.com/kr_nus/" },
      { label: "Facebook", url: "https://www.facebook.com/KentRidgeHall/" },
      { label: "Virtual tour", url: "https://www.nus.edu.sg/oam/virtual-tour/kent-ridge-hall/" },
    ],
    join: "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).",
    keyword: { primary: "kent ridge hall", volume: 5400 },
    related: ["eusoff", "sheares", "temasek"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, "https://www.nus.edu.sg/osa/kentridgehall/home", NUSSU_ABOUT],
    todo: ["Location and facilities", "Signature events"],
    seo: {
      title: "Kent Ridge Hall",
      description: "Kent Ridge Hall (KRH) at NUS: what the hall offers, performing arts, sports and committees, and how to apply through OSA.",
    },
    updated: UPDATED,
  },
  {
    hub: "halls",
    slug: "king-edward-vii",
    name: "King Edward VII Hall",
    short: "KEVII",
    kind: "hall of residence",
    serves: "residents of King Edward VII Hall",
    intro: "King Edward VII Hall (KEVII) is one of the six NUS halls of residence and a NUSSU associate body.",
    facts: [
      {
        text: "OSA describes a century-old tradition and a strong commitment to individual effectiveness within a living-learning community.",
        source: OSA_OPTIONS,
      },
      {
        text: "Out-of-classroom activities named by OSA are theatre arts, culture, music, sports, photo-journalism, community engagement and leadership.",
        source: OSA_OPTIONS,
      },
    ],
    flagship: [],
    links: [],
    join: "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).",
    keyword: { primary: "king edward vii hall", volume: 2900 },
    related: ["eusoff", "temasek", "raffles"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, NUSSU_ABOUT],
    todo: ["Hall website and socials", "Location and facilities", "Signature events"],
    seo: {
      title: "King Edward VII Hall",
      description: "King Edward VII Hall (KEVII) at NUS: its century-old tradition, activities from theatre to leadership, and how to apply through OSA.",
    },
    updated: UPDATED,
  },
  {
    hub: "halls",
    slug: "raffles",
    name: "Raffles Hall",
    short: "RH",
    kind: "hall of residence",
    serves: "residents of Raffles Hall",
    intro: "Raffles Hall (RH) is one of the six NUS halls of residence and a NUSSU associate body.",
    facts: [
      {
        text: "OSA says Raffles Hall was established in 1958, with strong alumni relations and a traditional culture of excellence.",
        source: OSA_OPTIONS,
      },
      {
        text: "OSA describes it as the largest and most centrally located hall on the Kent Ridge campus.",
        source: OSA_OPTIONS,
      },
    ],
    flagship: [],
    links: [],
    join: "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).",
    keyword: { primary: "raffles hall nus", volume: 1900 },
    related: ["eusoff", "sheares", "king-edward-vii"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, NUSSU_ABOUT],
    todo: ["Hall website and socials", "Signature events", "Facilities"],
    seo: {
      title: "Raffles Hall",
      description: "Raffles Hall (RH) at NUS: the largest, most central hall on Kent Ridge campus, its 1958 start and how to apply through OSA.",
    },
    updated: UPDATED,
  },
  {
    hub: "halls",
    slug: "sheares",
    name: "Sheares Hall",
    short: "SH",
    kind: "hall of residence",
    serves: "residents of Sheares Hall",
    intro: "Sheares Hall (SH) is one of the six NUS halls of residence and a NUSSU associate body.",
    facts: [
      {
        text: "OSA says Sheares Hall was founded in 1952, and its alumni network set up the first hall-based bursary at NUS.",
        source: OSA_OPTIONS,
      },
      { text: "Residents take part in cultural, sports, committee and community activities.", source: OSA_OPTIONS },
    ],
    flagship: [],
    links: [],
    join: "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).",
    keyword: { primary: "sheares hall", volume: 5400 },
    related: ["kent-ridge", "raffles", "temasek"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, NUSSU_ABOUT],
    todo: ["Hall website and socials", "Signature events", "Facilities"],
    seo: {
      title: "Sheares Hall",
      description: "Sheares Hall (SH) at NUS: founded in 1952, home of the first hall-based bursary, with cultural, sports and community life.",
    },
    updated: UPDATED,
  },
  {
    hub: "halls",
    slug: "temasek",
    name: "Temasek Hall",
    short: "TH",
    kind: "hall of residence",
    serves: "residents of Temasek Hall",
    intro: "Temasek Hall (TH) is one of the six NUS halls of residence and a NUSSU associate body.",
    facts: [
      {
        text: "OSA says Temasek Hall prides itself on sports excellence, including its results in the Inter-Hall Games.",
        source: OSA_OPTIONS,
      },
      {
        text: "The hall calls itself a Hall of Opportunities across sports, performing arts, leadership and committees.",
        source: OSA_OPTIONS,
      },
      { text: "The hall's website has an Inter-Hall Games event page.", source: "https://temasek.nus.edu.sg/event/ihg/" },
    ],
    flagship: [
      {
        text: "Temasek Hall Orientation Camp, a three-day camp for freshmen that ran from 2 to 5 August in 2026",
        source: "https://osa.nus.edu.sg/freshman-orientation-programme/",
      },
      { text: "Inter-Hall Games", source: "https://temasek.nus.edu.sg/event/ihg/" },
    ],
    links: [{ label: "Hall website", url: "https://temasek.nus.edu.sg/" }],
    join: "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).",
    keyword: { primary: "temasek hall nus", volume: 140 },
    related: ["kent-ridge", "sheares", "king-edward-vii"],
    events: ["rag-flag"],
    sources: [
      OSA_OPTIONS,
      "https://osa.nus.edu.sg/freshman-orientation-programme/",
      "https://temasek.nus.edu.sg/event/ihg/",
      "https://temasek.nus.edu.sg/",
      NUSSU_ABOUT,
    ],
    todo: ["Socials", "Facilities"],
    seo: {
      title: "Temasek Hall",
      description: "Temasek Hall (TH) at NUS: known for sport and the Inter-Hall Games, its orientation camp and how to apply through OSA.",
    },
    updated: UPDATED,
  },
];

export const hallBySlug = (slug: string) => halls.find((h) => h.slug === slug);
