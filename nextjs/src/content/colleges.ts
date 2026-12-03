// Residential colleges on the NUSSU Council. Facts come from docs/research/entities.json, each with a source URL.
import { NUSSU_ABOUT, OSA_OPTIONS, type Entity } from "./halls";

const JOIN = "Apply through the Joint Residential College Admission (JRCA) portal run by the Office of Student Affairs (OSA).";
const UPDATED = "2026-12-03";

export const colleges: Entity[] = [
  {
    hub: "colleges",
    slug: "capt",
    name: "College of Alice & Peter Tan",
    short: "CAPT",
    kind: "residential college",
    serves: "residents of the College of Alice & Peter Tan",
    intro: "The College of Alice & Peter Tan (CAPT) is an NUS residential college and a NUSSU associate body.",
    facts: [
      { text: "OSA says members live, learn and grow together through classroom activities and field visits with Fellows.", source: OSA_OPTIONS },
      {
        text: "The college stresses that active citizenship in an educational institution is about being equipped to take part in society.",
        source: OSA_OPTIONS,
      },
    ],
    flagship: [],
    links: [],
    join: JOIN,
    keyword: { primary: "college of alice and peter tan", volume: null },
    related: ["rc4", "tembusu", "acacia"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, NUSSU_ABOUT],
    todo: ["Official college website and socials", "Signature events"],
    seo: {
      title: "College of Alice & Peter Tan",
      description: "College of Alice & Peter Tan (CAPT) at NUS: classes and field visits with Fellows, active citizenship and how to apply via JRCA.",
    },
    updated: UPDATED,
  },
  {
    hub: "colleges",
    slug: "rc4",
    name: "Residential College 4",
    short: "RC4",
    kind: "residential college",
    serves: "residents of Residential College 4",
    intro: "Residential College 4 (RC4) is an NUS residential college and a NUSSU associate body.",
    facts: [
      {
        text: "OSA calls RC4 a safe space where students explore, lead and create their own paths, from arts and sports to startups and community projects.",
        source: OSA_OPTIONS,
      },
      { text: "RC4 focuses on systems thinking, to help students understand complex challenges.", source: OSA_OPTIONS },
    ],
    flagship: [],
    links: [],
    join: JOIN,
    keyword: { primary: "rc4 nus", volume: 140 },
    related: ["capt", "tembusu", "rvrc"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, NUSSU_ABOUT],
    todo: ["Official website and socials", "Signature events"],
    seo: {
      title: "Residential College 4",
      description: "RC4 at NUS: a residential college built around systems thinking, with arts, sports, startups and community projects. How to apply.",
    },
    updated: UPDATED,
  },
  {
    hub: "colleges",
    slug: "tembusu",
    name: "Tembusu College",
    short: "Tembusu",
    kind: "residential college",
    serves: "residents of Tembusu College",
    intro: "Tembusu College is an NUS residential college and a NUSSU associate body.",
    facts: [
      { text: "OSA describes a 21-storey college with a friendly culture, where learning runs through daily life.", source: OSA_OPTIONS },
      {
        text: "Student leadership sits with the College Students' Committee, which manages interest groups and events such as Halloween, Arts Week, tShop and Tembusu House Games.",
        source: "https://tembusu.nus.edu.sg/?p=76",
      },
    ],
    flagship: [
      {
        text: "Tembusu Welcome Week, which ran from 30 July to 2 August in the 2026 orientation programme",
        source: "https://osa.nus.edu.sg/freshman-orientation-programme/",
      },
      { text: "Tembusu House Games", source: "https://tembusu.nus.edu.sg/?p=76" },
    ],
    links: [{ label: "College website", url: "https://tembusu.nus.edu.sg/" }],
    join: JOIN,
    keyword: { primary: "nus tembusu", volume: 140 },
    related: ["capt", "rc4", "rvrc"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, "https://tembusu.nus.edu.sg/?p=76", "https://osa.nus.edu.sg/freshman-orientation-programme/", NUSSU_ABOUT],
    todo: ["Socials", "Interest group list"],
    seo: {
      title: "Tembusu College",
      description: "Tembusu College at NUS: a 21-storey residential college, Welcome Week, House Games and how to apply through JRCA.",
    },
    updated: UPDATED,
  },
  {
    hub: "colleges",
    slug: "rvrc",
    name: "Ridge View Residential College",
    short: "RVRC",
    kind: "residential college",
    serves: "residents of Ridge View Residential College",
    intro: "Ridge View Residential College (RVRC) is an NUS residential college and a NUSSU associate body.",
    facts: [
      {
        text: "OSA describes it as a residential college in nature, with interconnected buildings in lush grounds that make a close-knit kampong community.",
        source: OSA_OPTIONS,
      },
      { text: "RVRC is the only residential college with both single and double rooms, according to OSA.", source: OSA_OPTIONS },
    ],
    flagship: [],
    links: [],
    join: `${JOIN} OSA also lists an RVRC programme appeal route for people who miss the window.`,
    keyword: { primary: "nus rvrc", volume: 110 },
    related: ["capt", "rc4", "tembusu"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, NUSSU_ABOUT],
    todo: ["Official website and socials", "Signature events"],
    seo: {
      title: "Ridge View Residential College",
      description: "Ridge View Residential College (RVRC) at NUS: a close-knit college in lush grounds with single and double rooms. How to apply.",
    },
    updated: UPDATED,
  },
  {
    hub: "colleges",
    slug: "acacia",
    name: "Acacia College",
    short: "Acacia",
    kind: "residential college",
    serves: "residents of Acacia College",
    intro: "Acacia College is the newest NUS residential college and, as confirmed by NUSSU, a NUSSU associate body.",
    facts: [
      {
        text: "Its motto is 'Action. Imagination'. OSA says residents examine the social, cultural and ethical implications of Artificial Intelligence.",
        source: OSA_OPTIONS,
      },
      {
        text: "Its 2025 events included a first Welcome Dinner, a Reading Club session with NUS Libraries and Inter-House Games.",
        source: "https://acacia.nus.edu.sg/events-2025",
      },
      { text: "The 2026 freshman orientation camp, Acacia FOC: Solaria, ran from 28 to 31 July 2026.", source: "https://osa.nus.edu.sg/freshman-orientation-programme/" },
    ],
    flagship: [{ text: "Acacia FOC: Solaria", source: "https://osa.nus.edu.sg/freshman-orientation-programme/" }],
    links: [
      { label: "Enquiries", url: "mailto:acacia@nus.edu.sg" },
      { label: "College events page", url: "https://acacia.nus.edu.sg/events-2025" },
    ],
    join: JOIN,
    keyword: { primary: "nus acacia college", volume: null },
    related: ["capt", "rc4", "tembusu"],
    events: ["rag-flag"],
    sources: [OSA_OPTIONS, "https://acacia.nus.edu.sg/events-2025", "https://osa.nus.edu.sg/freshman-orientation-programme/"],
    todo: ["Socials", "Confirm the FOC date range against the OSA page"],
    seo: {
      title: "Acacia College (NUS)",
      description: "Acacia College at NUS: the newest residential college, with the motto 'Action. Imagination' and a focus on AI. How to apply through JRCA.",
    },
    updated: UPDATED,
  },
];

export const collegeBySlug = (slug: string) => colleges.find((c) => c.slug === slug);
