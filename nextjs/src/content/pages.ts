/**
 * One place for every page's card details: label, a one-line description and a photo, keyed by href. Related-page
 * cards fall back to it whenever a caller gives no text or image, and `completeRelated` uses the menu sections to
 * fill a short related list with the nearest sibling and hub pages, so every page shows exactly four cards.
 * Descriptions reuse the menu's (`NAV_CHILDREN` in shell/data.ts) wherever the menu has one.
 */
import type { PhotoKey } from "@/components/blocks/photos";
import { NAV_CHILDREN } from "@/components/shell/data";
import { clubs } from "./clubs";
import { colleges } from "./colleges";
import { committees } from "./committees";
import { halls } from "./halls";
import { houses } from "./houses";

export type PageInfo = { label: string; text: string; photo: PhotoKey };

/** Hubs and pages the menu does not describe. */
const OWN: Record<string, PageInfo> = {
  "/": { label: "Home", text: "The NUS Students' Union", photo: "campusSign" },
  "/about": { label: "About", text: "Who we are and how to join", photo: "council" },
  "/campus-life": { label: "Campus Life", text: "Clubs, events and Yusof Ishak House", photo: "studentLifeFair" },
  "/resources": { label: "Resources", text: "Support, funding and the calendar", photo: "library" },
  "/freshman": { label: "Freshman", text: "Start here at NUS", photo: "freshmenMascot" },
  "/yih-reopening": { label: "YIH Reopening", text: "The 15 October 2025 reopening day", photo: "yih" },
  "/blog": { label: "Blog", text: "Every weekly NUSSU post", photo: "glowsticks" },
  "/privacy": { label: "Privacy", text: "How this site handles your data", photo: "nusFolder" },
  "/accessibility": { label: "Accessibility", text: "How the site works for everyone", photo: "studentsWalking" },
  "/work/rag-flag": { label: "RAG & Flag", text: "NUS's charity performance and flag day", photo: "ragFlag" },
  "/work/union-camp": { label: "Union Camp", text: "NUSSU's orientation camp for freshmen", photo: "unionCamp" },
  "/work/student-life-fair": { label: "Student Life Fair", text: "Meet 200+ student groups in one place", photo: "studentLifeFair" },
  "/work/supernova": { label: "Supernova", text: "NUSSU's concert night", photo: "supernova" },
  "/work/exam-welfare-pack": { label: "Exam Welfare Pack", text: "Free packs before exams", photo: "welfarePacks" },
  "/work/freshman-welfare-gift": { label: "Freshman Welfare Gift", text: "A free T-shirt for every freshman", photo: "freshmanGift" },
};

/** Photos for the menu's pages (their label and text come from the menu). */
const MENU_PHOTO: Record<string, PhotoKey> = {
  "/history": "council",
  "/faq": "fieldFriends",
  "/committees": "workshop",
  "/get-involved": "recruitment",
  "/feedback": "workshopRoom",
  "/partnerships": "boothGame",
  "/clubs": "studentLifeFair2",
  "/events": "ragFlag",
  "/yusof-ishak-house": "yih",
  "/campus-guide": "nusSign",
  "/campus-tour": "campusSign",
  "/student-support": "uhc",
  "/welfare": "welfarePacks",
  "/funding": "workshop",
  "/academic-calendar": "studyLaptops",
  "/sustainability": "treePlanting",
  "/freshman-guide": "orientationBeach",
  "/fop": "freshmenMascot",
  "/open-house": "openHouse",
  "/halls": "orientationTeam",
  "/houses": "utown",
  "/colleges": "utownDusk",
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const PAGES: Record<string, PageInfo> = (() => {
  const out: Record<string, PageInfo> = { ...OWN };
  for (const kids of Object.values(NAV_CHILDREN))
    for (const c of kids) out[c.href] = { label: c.label, text: c.text, photo: MENU_PHOTO[c.href] ?? "campusSign" };
  for (const c of clubs) out[`/clubs/${c.slug}`] = { label: c.name, text: `For ${c.serves}`, photo: "studentLifeFair" };
  for (const h of halls) out[`/halls/${h.slug}`] = { label: h.name, text: "One of the six NUS halls", photo: "orientationTeam" };
  for (const h of houses) out[`/houses/${h.slug}`] = { label: h.name, text: "One of the four NUS Houses", photo: "utown" };
  for (const c of colleges) out[`/colleges/${c.slug}`] = { label: c.name, text: "One of the five residential colleges", photo: "utownDusk" };
  for (const c of committees) out[`/committees/${c.slug}`] = { label: c.name, text: `For ${c.serves.charAt(0).toLowerCase()}${c.serves.slice(1)}`, photo: "workshop" };
  return out;
})();

/** Prefix fallbacks for pages not listed above (event years, blog posts, other work pages). */
const PREFIX: [string, (rest: string) => PageInfo][] = [
  ["/events/", (y) => ({ label: `NUS Events ${y}`, text: `NUSSU events in ${y}`, photo: "ragDay" })],
  ["/blog/", () => ({ label: "Blog post", text: "A weekly NUSSU post", photo: "glowsticks" })],
  ["/work/", (s) => ({ label: cap(s.replace(/-/g, " ")), text: "A NUSSU event", photo: "stageFlags" })],
];

export function pageInfo(href: string): PageInfo | undefined {
  if (PAGES[href]) return PAGES[href];
  const hit = PREFIX.find(([pre]) => href.startsWith(pre));
  return hit ? hit[1](href.slice(hit[0].length)) : undefined;
}

const HUBS = Object.keys(NAV_CHILDREN);

/** The listing page one level up for a detail page (/clubs/science -> /clubs), else null. */
function parentOf(path: string) {
  const parts = path.split("/").filter(Boolean);
  return parts.length > 1 ? `/${parts[0]}` : null;
}

/** The menu section a page sits in: the hub itself, or the hub whose pages include it (or its parent). */
function sectionOf(path: string) {
  if (NAV_CHILDREN[path]) return path;
  const page = parentOf(path) ?? path;
  return HUBS.find((h) => NAV_CHILDREN[h].some((c) => c.href === page)) ?? null;
}

export type RelatedLike = { label: string; href: string; text?: string };

/**
 * Exactly `n` related pages for `path`: the caller's list first (in its order, without the page itself or repeats),
 * trimmed to `n`, then filled with the parent listing page, the pages beside it in its menu section, its hub and the
 * other hubs. Missing descriptions come from PAGES.
 */
export function completeRelated<T extends RelatedLike>(items: T[], path: string, n = 4): (T | RelatedLike)[] {
  const seen = new Set<string>([path]);
  const out: (T | RelatedLike)[] = [];
  const add = (it: T | RelatedLike) => {
    if (out.length >= n || seen.has(it.href)) return;
    seen.add(it.href);
    out.push(it);
  };
  items.forEach(add);
  const section = sectionOf(path);
  const fill = [
    parentOf(path),
    ...(section ? NAV_CHILDREN[section].map((c) => c.href) : []),
    section,
    ...HUBS,
  ].filter((h): h is string => Boolean(h));
  for (const href of fill) {
    const info = pageInfo(href);
    if (info) add({ label: info.label, href, text: info.text });
  }
  return out.map((it) => (it.text ? it : { ...it, text: pageInfo(it.href)?.text }));
}
