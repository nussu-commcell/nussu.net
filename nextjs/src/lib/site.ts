export const SITE_URL = "https://nussu.net";
export const SITE_NAME = "NUS Students' Union (NUSSU)";
// Framer had "Offical" in every title; fixed here.
export const DEFAULT_TITLE = "NUS Students' Union (NUSSU) Official Website";
export const DEFAULT_DESCRIPTION =
  "The National University of Singapore Students’ Union (NUSSU) is a unique, student-run organization operating autonomously from the university administration in terms of operations and budget.";
export const OG_IMAGE = { url: "/framer/PjJWyXEOzofwiaTdp31lFa4UIw.png", width: 1024, height: 520, alt: "Empowering Students, Shaping Futures." };
/** Page title: "<Page> | NUS Students' Union (NUSSU)", short enough for search results (keep <Page> under ~25 chars). */
export const pageTitle = (page: string) => `${page.trim()} | ${SITE_NAME}`;
export const itemTitle = pageTitle;
