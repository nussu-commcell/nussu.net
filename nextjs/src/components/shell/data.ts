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
