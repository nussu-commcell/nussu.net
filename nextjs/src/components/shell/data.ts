/** Shared copy and URLs for the shell (taken from the Framer Navigation / Footer components). */
export const ADDRESS = "Yusof Ishak House, Level 4, 31 Lower Kent Ridge Road, Singapore 119077";
export const FEEDBACK_URL =
  "https://forms.office.com/Pages/ResponsePage.aspx?id=Xu-lWwkxd06Fvc_rDTR-gv-6M0KLgbFDmfGuMFrpl9lUMkxOWFk5NlQyN0syWk85MjBDVjVYVDVLVS4u";
export const LINKTREE_URL =
  "https://linktr.ee/myNUSSU?fbclid=PAZXh0bgNhZW0CMTEAAaYDYUznxL3VG4E8F2aF_VwRVl4Yrl5fsJYYqvqg2_8DdLYqGZTSKc4eGS4_aem_EKtg1ocBC5ZRxQ4MVTfY2Q";

/** Menu overlay links. The page you are on is shown in orange. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "Resources", href: "/resources" },
  { label: "Freshman", href: "/freshman" },
  { label: "YIH Reopening", href: "/yih-reopening" },
] as const;

/** A section's pages, shown in the menu overlay (panel on desktop, accordion on tablets and phones). Keyed by the parent href. */
export type NavChild = { label: string; href: string; text: string };
export const NAV_CHILDREN: Record<string, readonly NavChild[]> = {
  "/about": [
    { label: "History", href: "/history", text: "Where NUSSU comes from" },
    { label: "FAQ", href: "/faq", text: "Quick answers about the Union" },
    { label: "Committees", href: "/committees", text: "The teams that run NUSSU" },
    { label: "Get involved", href: "/get-involved", text: "Committees, camps, clubs and volunteering" },
    { label: "Feedback", href: "/feedback", text: "Tell NUSSU what to improve" },
    { label: "Partnerships", href: "/partnerships", text: "Sponsors, giveaways and events" },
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
  "/freshman": [
    { label: "Freshman guide", href: "/freshman-guide", text: "Your first weeks at NUS" },
    { label: "FOP", href: "/fop", text: "Find your orientation camps" },
    { label: "Open House", href: "/open-house", text: "Visit NUS and meet the Union" },
    { label: "Halls", href: "/halls", text: "The six NUS halls" },
    { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
    { label: "Colleges", href: "/colleges", text: "The five residential colleges" },
  ],
};

/** Footer sitemap: every page, grouped by section. The group name links to the hub. `external` opens a new tab. */
export type FooterLink = { label: string; href: string; external?: boolean };
export const FOOTER_SITEMAP: readonly { label: string; href: string; links: readonly FooterLink[] }[] = [
  {
    label: "Home",
    href: "/",
    links: [{ label: "Linktree", href: LINKTREE_URL, external: true }],
  },
  {
    label: "About",
    href: "/about",
    links: [
      { label: "History", href: "/history" },
      { label: "FAQ", href: "/faq" },
      { label: "Committees", href: "/committees" },
      { label: "Get involved", href: "/get-involved" },
      { label: "Feedback", href: "/feedback" },
      { label: "Feedback form", href: FEEDBACK_URL, external: true },
      { label: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    label: "Campus Life",
    href: "/campus-life",
    links: [
      { label: "Clubs", href: "/clubs" },
      { label: "Events", href: "/events" },
      { label: "Yusof Ishak House", href: "/yusof-ishak-house" },
      { label: "Campus guide", href: "/campus-guide" },
      { label: "Campus tour", href: "/campus-tour" },
      { label: "YIH Reopening", href: "/yih-reopening" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    links: [
      { label: "Student support", href: "/student-support" },
      { label: "Welfare", href: "/welfare" },
      { label: "Funding", href: "/funding" },
      { label: "Academic calendar", href: "/academic-calendar" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    label: "Freshman",
    href: "/freshman",
    links: [
      { label: "Freshman guide", href: "/freshman-guide" },
      { label: "FOP", href: "/fop" },
      { label: "Open House", href: "/open-house" },
      { label: "Halls", href: "/halls" },
      { label: "Houses", href: "/houses" },
      { label: "Colleges", href: "/colleges" },
    ],
  },
];

/** Legal row: small links at the very bottom of the footer, beside the copyright. */
export const FOOTER_LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

/** Pages whose menu has only five entries (404, blog posts): no "YIH Reopening". */
export const NAV_LINKS_FIVE = NAV_LINKS.slice(0, 5);

/** Work pages on Framer carry a leftover template menu (fake New York address, links to the template seller). Not used: work pages get the blog menu layout with NUSSU content (intended difference). */
export const NAV_LINKS_WORK = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/campus-life" },
  { label: "Stories", href: "/resources" },
  { label: "Contact", href: "mailto:hi@cocobasic.com" },
] as const;
export const WORK_MENU_EMAIL = "mailto:hi@cocobasic.com";
export const WORK_MENU_SITE = "https://cocobasic.lemonsqueezy.com";

export const SOCIAL_ICONS = [
  { href: "https://t.me/nushappenings", label: "Telegram", icon: "telegram" },
  { href: "https://www.tiktok.com/@my.nussu", label: "TikTok", icon: "tiktok" },
  { href: "https://www.instagram.com/mynussu/?hl=en", label: "Instagram", icon: "instagram" },
  { href: "https://sg.linkedin.com/company/nussu", label: "LinkedIn", icon: "linkedin" },
] as const;

export const SOCIAL_LINKS = [
  { href: "https://www.instagram.com/nussuwelfare/", label: "Student welfare" },
  { href: "https://www.instagram.com/nusstudentlife/%20", label: "Student life" },
] as const;

/** Framer's "—" (em dash) in the copyright line, kept exactly as on the site. */
export const COPYRIGHT_REST = " — National University of Singapore Students' Union";
