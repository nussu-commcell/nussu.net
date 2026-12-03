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

/** Second line of links under a menu entry (content plan, section 11). Keyed by the parent href. */
export type NavChild = { label: string; href: string };
export const NAV_CHILDREN: Record<string, readonly NavChild[]> = {
  "/about": [
    { label: "History", href: "/history" },
    { label: "FAQ", href: "/faq" },
    { label: "Committees", href: "/committees" },
    { label: "Get involved", href: "/get-involved" },
    { label: "Feedback", href: "/feedback" },
    { label: "Partnerships", href: "/partnerships" },
  ],
  "/campus-life": [
    { label: "Clubs", href: "/clubs" },
    { label: "Events", href: "/events" },
    { label: "Yusof Ishak House", href: "/yusof-ishak-house" },
    { label: "Campus guide", href: "/campus-guide" },
    { label: "Campus tour", href: "/campus-tour" },
  ],
  "/resources": [
    { label: "Student support", href: "/student-support" },
    { label: "Welfare", href: "/welfare" },
    { label: "Funding", href: "/funding" },
    { label: "Academic calendar", href: "/academic-calendar" },
    { label: "Sustainability", href: "/sustainability" },
  ],
  "/freshman": [
    { label: "Freshman guide", href: "/freshman-guide" },
    { label: "FOP", href: "/fop" },
    { label: "Open House", href: "/open-house" },
    { label: "Halls", href: "/halls" },
    { label: "Houses", href: "/houses" },
    { label: "Colleges", href: "/colleges" },
  ],
};

/** Footer "Guides" column and legal row (content plan, section 11). */
export const FOOTER_GUIDES = [
  { label: "Clubs", href: "/clubs" },
  { label: "Halls", href: "/halls" },
  { label: "Colleges", href: "/colleges" },
  { label: "Committees", href: "/committees" },
  { label: "Events", href: "/events" },
  { label: "Yusof Ishak House", href: "/yusof-ishak-house" },
  { label: "Open House", href: "/open-house" },
  { label: "Student support", href: "/student-support" },
  { label: "FAQ", href: "/faq" },
] as const;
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
