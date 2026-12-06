import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, pageTitle } from "./site";
import { SOCIAL_ICONS } from "@/components/shell/data";

/** One place for the title, description, share image and breadcrumb of every existing route. */
export type Crumb = { label: string; href?: string };
export type SeoEntry = {
  /** Under 60 characters. */
  title: string;
  /** Under 160 characters, with the page's primary keyword. */
  description: string;
  /** Text and eyebrow for /og. Work pages keep their cover photo instead. */
  og?: { title: string; eyebrow: string };
  /** Breadcrumb trail after "Home". The last item is the page itself. */
  crumbs: Crumb[];
};

const HOME: Crumb = { label: "Home", href: "/" };
const CAMPUS: Crumb = { label: "Campus Life", href: "/campus-life" };
const RES: Crumb = { label: "Resources", href: "/resources" };

export const SEO: Record<string, SeoEntry> = {
  "/": {
    title: "NUS Students' Union (NUSSU) | Events and Student Welfare",
    description:
      "The NUS Students' Union (NUSSU) runs RAG & Flag, Union Camp, Supernova and welfare packs for NUS students. See events, news and how to get involved.",
    og: { title: "NUS Students' Union (NUSSU)", eyebrow: "Events and student welfare" },
    crumbs: [],
  },
  "/about": {
    title: "About NUSSU: NUS Students' Union Council and Clubs",
    description:
      "About the NUS Students' Union (NUSSU): its vision, the 47th Executive Committee, constituent clubs, associate halls and colleges, and history since 1949.",
    og: { title: "About NUSSU", eyebrow: "Council, clubs and history" },
    crumbs: [{ label: "About", href: "/about" }],
  },
  "/resources": {
    title: pageTitle("NUS Student Resources"),
    description:
      "NUSSU guides for new NUS students: financial aid, scholarships and wellbeing support, plus weekly event updates from the NUS Students' Union.",
    og: { title: "NUS Student Resources", eyebrow: "Guides and updates" },
    crumbs: [{ label: "Resources", href: "/resources" }],
  },
  "/freshman": {
    title: pageTitle("NUS Freshman Orientation 2026"),
    description:
      "NUS freshman orientation 2026: FOP, RAG & Flag, Student Life Fair, Supernova, camp windows from 2 June to 6 July and the Open House Student Village.",
    og: { title: "NUS Freshman Orientation 2026", eyebrow: "Freshman" },
    crumbs: [{ label: "Freshman", href: "/freshman" }],
  },
  "/campus-life": {
    title: pageTitle("NUS Campus Life"),
    description:
      "Find NUS campus events and student groups: Supernova, Student Life Fair, Union Camp, welfare gifts and RAG & Flag, all run by the NUS Students' Union.",
    og: { title: "NUS Campus Life", eyebrow: "Events and student groups" },
    crumbs: [CAMPUS],
  },
  "/fop": {
    title: pageTitle("NUS FOP 2026"),
    description:
      "NUS FOP 2026: camp dates for hostels, faculty clubs and international students, NUSSU's RAG & Flag, Student Life Fair and Supernova, and where to sign up.",
    og: { title: "NUS FOP 2026", eyebrow: "Freshman" },
    crumbs: [{ label: "Freshman", href: "/freshman" }, { label: "FOP", href: "/fop" }],
  },
  "/yih-reopening": {
    title: pageTitle("Yusof Ishak House Reopening"),
    description:
      "Yusof Ishak House reopening on 15 October 2025, 11am to 6pm: NUSSU history exhibit, Club Room, Computer Lab and cell booths on Level 4.",
    og: { title: "Yusof Ishak House Reopening", eyebrow: "Campus Life" },
    crumbs: [CAMPUS, { label: "YIH Reopening", href: "/yih-reopening" }],
  },
  "/work/rag-flag": {
    title: pageTitle("NUS RAG & Flag 2025"),
    description:
      "NUSSU RAG & Flag is a yearly NUS charity event: Flag Day fundraising for Community Chest and RAG Day performances at UTown Green on 8 August 2025.",
    crumbs: [CAMPUS, { label: "RAG & Flag", href: "/work/rag-flag" }],
  },
  "/work/union-camp": {
    title: pageTitle("NUS Union Camp 2025 and 2026"),
    description:
      "NUS Union Camp is one of the largest inter-faculty camps at NUS, run by NUSSU. It ran from 11 to 13 July in 2025 and in 2026, across campus.",
    crumbs: [CAMPUS, { label: "Union Camp", href: "/work/union-camp" }],
  },
  "/work/freshman-welfare-gift": {
    title: pageTitle("NUS Freshman Welfare Gift"),
    description:
      "The NUSSU Freshman Welfare Gift gives every incoming NUS freshman a free T-shirt. Claim yours by showing your NUS Admin Card.",
    crumbs: [CAMPUS, { label: "Freshman Welfare Gift", href: "/work/freshman-welfare-gift" }],
  },
  "/work/exam-welfare-pack": {
    title: pageTitle("NUS Exam Welfare Pack (EWP)"),
    description:
      "The NUS Exam Welfare Pack (EWP) is a NUSSU initiative that sends snacks, skin care and e-vouchers to the 10 faculties for students during exams.",
    crumbs: [CAMPUS, { label: "Exam Welfare Pack", href: "/work/exam-welfare-pack" }],
  },
  "/work/student-life-fair": {
    title: pageTitle("NUS Student Life Fair 2025"),
    description:
      "The NUS Student Life Fair (SLF) is a yearly NUSSU event where interest groups, societies, arts and sports groups run booths and recruit new members.",
    crumbs: [CAMPUS, { label: "Student Life Fair", href: "/work/student-life-fair" }],
  },
  "/work/supernova": {
    title: pageTitle("NUS Supernova 2025"),
    description:
      "NUS Supernova: Rising Star is a yearly outdoor music and dance festival organised by NUSSU and the Cultural Activities Club, at UTown Green on 15 August 2025.",
    crumbs: [CAMPUS, { label: "Supernova", href: "/work/supernova" }],
  },
};

/** Blog posts: the visible titles carry emoji, so the search titles are written here. */
const BLOG: Record<string, { title: string; description: string; label: string }> = {
  "dive-into-creativity-arts-fest-workshops-unmissable-events-this-week": {
    title: "NUS Events: Arts Fest and Workshops | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: Arts Fest, workshops and other things happening on campus that week.",
    label: "Arts Fest and Workshops",
  },
  "explore-create-connect-global-fest-entrepreneurship-more-this-week": {
    title: "NUS Events: Global Fest and Entrepreneurship | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: Global Fest, entrepreneurship activities and more happening on campus that week.",
    label: "Global Fest and Entrepreneurship",
  },
  "discover-create-connect-open-house-arts-fest-exciting-events-await": {
    title: "NUS Events: Open House and Arts Fest | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: Open House, Arts Fest and other events happening on campus that week.",
    label: "Open House and Arts Fest",
  },
  "stay-connected-volunteer-drives-fundraisers-inspiring-events-this-week": {
    title: "NUS Events: Volunteer Drives and Fundraisers | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: volunteer drives, fundraisers and other events happening on campus that week.",
    label: "Volunteer Drives and Fundraisers",
  },
  "don-t-miss-out-nussu-union-camp-recruitment-nus-career-fest-2025-exciting-events-this-week": {
    title: "NUS Events: Union Camp Recruitment, Career Fest | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: NUSSU Union Camp recruitment, NUS Career Fest 2025 and more happening that week.",
    label: "Union Camp Recruitment and Career Fest",
  },
  "exciting-events-this-week-festive-celebrations-career-opportunities-more": {
    title: "NUS Events: Festive Celebrations and Careers | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: festive celebrations, career opportunities and more happening on campus that week.",
    label: "Festive Celebrations and Careers",
  },
  "this-week-s-key-events-valentine-s-concert-career-fests-more": {
    title: "NUS Events: Valentine's Concert and Career Fests | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: the Valentine's concert, career fests and more happening on campus that week.",
    label: "Valentine's Concert and Career Fests",
  },
  "fresh-updates-discover-this-week-s-highlights": {
    title: "NUS Events: Weekly Highlights | NUSSU",
    description: "NUSSU's weekly roundup of NUS events for students: the highlights and updates from the NUS Students' Union that week.",
    label: "Weekly Highlights",
  },
};

for (const [slug, b] of Object.entries(BLOG)) {
  SEO[`/blog/${slug}`] = {
    title: b.title,
    description: b.description,
    og: { title: b.label, eyebrow: "NUS Events" },
    crumbs: [RES, { label: b.label, href: `/blog/${slug}` }],
  };
}

export const abs = (href: string) => (href.startsWith("http") ? href : `${SITE_URL}${href === "/" ? "" : href}`);

/** Relative URL of the generated share image (1200x630). */
export const ogImagePath = (title: string, eyebrow: string) => `/og?title=${encodeURIComponent(title)}&eyebrow=${encodeURIComponent(eyebrow)}`;

export const OG_SIZE = { width: 1200, height: 630 };

type Img = { url: string; width: number; height: number; alt: string; type?: string };

/** Metadata for one route: title, description, canonical, Open Graph and Twitter. `image` overrides the generated one (work covers). */
export function seoMetadata(path: string, image?: Img): Metadata {
  const e = SEO[path];
  const img: Img = image ?? { url: ogImagePath(e.og?.title ?? e.title, e.og?.eyebrow ?? "NUSSU"), ...OG_SIZE, alt: e.og?.title ?? e.title };
  return {
    title: e.title,
    description: e.description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title: e.title, description: e.description, url: path, images: [img] },
    twitter: { card: "summary_large_image", title: e.title, description: e.description, images: [{ url: img.url, alt: img.alt, ...(img.type ? { type: img.type } : {}) }] },
  };
}

/** BreadcrumbList for a route, from its `crumbs` (Home is added first). */
export function breadcrumbsFor(path: string) {
  const e = SEO[path];
  const items = [HOME, ...e.crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href ?? path) })),
  };
}

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/** Organization and WebSite, rendered once in the root layout. */
export const siteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["NUSSU", "National University of Singapore Students' Union", "NUS Students' Union"],
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: abs("/framer/YcXlLszyuz7DSyLYTY82QGRYaM.png"), width: 2048, height: 2048 },
    description:
      "The National University of Singapore Students' Union (NUSSU) is a student-run organisation that serves as the bridge between NUS students and the University's senior management.",
    foundingDate: "1949",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Yusof Ishak House, Level 4, 31 Lower Kent Ridge Road",
      addressLocality: "Singapore",
      postalCode: "119077",
      addressCountry: "SG",
    },
    sameAs: SOCIAL_ICONS.map((s) => s.href.split("?")[0]),
    parentOrganization: { "@type": "CollegeOrUniversity", name: "National University of Singapore", url: "https://www.nus.edu.sg" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-SG",
    publisher: { "@id": ORG_ID },
  },
];

export const orgRef = { "@id": ORG_ID };
