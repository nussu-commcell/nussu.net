// The four NUS Houses, confirmed by NUSSU Communications (3 Dec 2026) as associate bodies.
// Facts come from docs/research/entities.json, each with a source URL. Leftover gaps stay in `todo` and are never rendered.
import { OSA_OPTIONS, type Entity } from "./halls";

const OSA_FOP = "https://osa.nus.edu.sg/freshman-orientation-programme/";
const JOIN = "Apply through the NUS hostel application run by the Office of Student Affairs (OSA).";
const UPDATED = "2026-12-03";
const NUSSU_NOTE = "as confirmed by NUSSU, a NUSSU associate body";

export const houses: Entity[] = [
  {
    hub: "houses",
    slug: "helix",
    name: "Helix House",
    short: "Helix",
    kind: "house",
    serves: "residents of Helix House",
    intro: `Helix House is one of the four NUS Houses and, ${NUSSU_NOTE}.`,
    facts: [
      { text: "Its tagline is 'DNA that binds'. OSA says it aims to build a happy, close-knit and caring community.", source: OSA_OPTIONS },
      { text: "OSA calls it new, with residents having a direct hand in shaping the House's DNA.", source: OSA_OPTIONS },
    ],
    flagship: [],
    links: [],
    join: JOIN,
    keyword: { primary: "nus helix house", volume: 110 },
    related: ["lighthouse", "pioneer", "valour"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS],
    todo: ["Official website and socials", "Location and signature events", "Orientation camp name and dates"],
    seo: {
      title: "Helix House (NUS)",
      description: "Helix House at NUS: a new House with the tagline 'DNA that binds', single rooms, no meal plan and how to apply through OSA.",
    },
    updated: UPDATED,
  },
  {
    hub: "houses",
    slug: "lighthouse",
    name: "LightHouse",
    short: "LightHouse",
    kind: "house",
    serves: "residents of LightHouse",
    intro: `LightHouse is one of the four NUS Houses and, ${NUSSU_NOTE}.`,
    facts: [
      {
        text: "OSA describes it as a home where students do not need to try to be different, where connections thrive and where students value themselves and others.",
        source: OSA_OPTIONS,
      },
      { text: "The LightHouse Freshmen Orientation Camp 2026 ran from 31 July to 2 August.", source: OSA_FOP },
    ],
    flagship: [{ text: "LightHouse Freshmen Orientation Camp (LHOC)", source: OSA_FOP }],
    links: [{ label: "Instagram", url: "https://www.instagram.com/nuslighthouse/" }],
    join: JOIN,
    keyword: { primary: "nus lighthouse", volume: 140 },
    related: ["helix", "pioneer", "valour"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, OSA_FOP],
    todo: ["Official website", "Signature events"],
    seo: {
      title: "LightHouse (NUS)",
      description: "LightHouse at NUS: a House where connections thrive, with single rooms, no meal plan, a freshmen camp and how to apply through OSA.",
    },
    updated: UPDATED,
  },
  {
    hub: "houses",
    slug: "pioneer",
    name: "Pioneer House",
    short: "Pioneer",
    kind: "house",
    serves: "residents of Pioneer House",
    intro: `Pioneer House is one of the four NUS Houses and, ${NUSSU_NOTE}.`,
    facts: [
      { text: "OSA says Pioneer House focuses on proactive pastoral care and mentoring.", source: OSA_OPTIONS },
      {
        text: "Its signature Peer Mentorship Programme gives freshmen academic guidance and student-life care from a select group of senior Peer Mentors.",
        source: OSA_OPTIONS,
      },
    ],
    flagship: [{ text: "Peer Mentorship Programme", source: OSA_OPTIONS }],
    links: [],
    join: JOIN,
    keyword: { primary: "nus pioneer house", volume: 140 },
    related: ["helix", "lighthouse", "valour"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS],
    todo: ["Official website and socials", "Signature events and orientation camp"],
    seo: {
      title: "Pioneer House (NUS)",
      description: "Pioneer House at NUS: pastoral care and a Peer Mentorship Programme for freshmen, with single rooms and no meal plan. How to apply.",
    },
    updated: UPDATED,
  },
  {
    hub: "houses",
    slug: "valour",
    name: "Valour House",
    short: "Valour",
    kind: "house",
    serves: "residents of Valour House, especially athletes",
    intro: `Valour House is NUS's first sports-themed hostel and, ${NUSSU_NOTE}.`,
    facts: [
      { text: "OSA says it sits beside the University Sports Centre and invites students to discover resilience.", source: OSA_OPTIONS },
      { text: "It offers sports programmes, facilities, a performance lab and a recovery lounge for new and seasoned athletes.", source: OSA_OPTIONS },
    ],
    flagship: [],
    links: [],
    join: JOIN,
    keyword: { primary: "nus valour house", volume: 480 },
    related: ["helix", "lighthouse", "pioneer"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS],
    todo: ["Official website and socials", "Signature events and orientation camp"],
    seo: {
      title: "Valour House (NUS)",
      description: "Valour House is the first sports-themed hostel at NUS, beside the University Sports Centre, with a performance lab and recovery lounge.",
    },
    updated: UPDATED,
  },
];

export const houseBySlug = (slug: string) => houses.find((h) => h.slug === slug);
