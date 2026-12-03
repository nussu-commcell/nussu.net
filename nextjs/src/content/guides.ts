import type { RelatedLink } from "@/components/ds/RelatedLinks";

/** "Guides" block at the end of each hub page (content plan, section 12, rule 6): the pages one level down. */
export const HUB_GUIDES: Record<"/about" | "/freshman" | "/campus-life" | "/resources", RelatedLink[]> = {
  "/about": [
    { label: "History", href: "/history", text: "Where NUSSU comes from" },
    { label: "FAQ", href: "/faq", text: "Quick answers about the Union" },
    { label: "Committees", href: "/committees", text: "The teams that run NUSSU" },
    { label: "Get involved", href: "/get-involved", text: "Committees, camps, clubs and volunteering" },
    { label: "Feedback", href: "/feedback", text: "Tell NUSSU what to improve" },
    { label: "Partnerships", href: "/partnerships", text: "Sponsors, giveaways and events" },
  ],
  "/freshman": [
    { label: "Freshman guide", href: "/freshman-guide", text: "Your first weeks at NUS" },
    { label: "Open House", href: "/open-house", text: "Visit NUS and meet the Union" },
    { label: "Halls", href: "/halls", text: "The six NUS halls" },
    { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
    { label: "Colleges", href: "/colleges", text: "The five residential colleges" },
  ],
  "/campus-life": [
    { label: "Clubs", href: "/clubs", text: "The 14 constituent clubs" },
    { label: "Events", href: "/events", text: "RAG & Flag, Supernova and more" },
    { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "The Union's home on campus" },
    { label: "Campus guide", href: "/campus-guide", text: "Find your way around NUS" },
    { label: "Campus tour", href: "/campus-tour", text: "Visit the campus on your own" },
  ],
  "/resources": [
    { label: "Student support", href: "/student-support", text: "Where to get help" },
    { label: "Welfare", href: "/welfare", text: "Free packs, gifts and workshops" },
    { label: "Funding", href: "/funding", text: "Money and licences for student groups" },
    { label: "Academic calendar", href: "/academic-calendar", text: "Semesters, Recess Week and exams" },
    { label: "Sustainability", href: "/sustainability", text: "A guide for student-led events" },
  ],
};

/** The compact row on the home page: the four main hubs. */
export const HOME_HUBS: RelatedLink[] = [
  { label: "About", href: "/about", text: "Who we are and how to join" },
  { label: "Freshman", href: "/freshman", text: "Start here at NUS" },
  { label: "Campus Life", href: "/campus-life", text: "Clubs, events and Yusof Ishak House" },
  { label: "Resources", href: "/resources", text: "Support, funding and the calendar" },
];
