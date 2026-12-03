import type { Metadata } from "next";
import { SITE_NAME, pageTitle } from "@/lib/site";

/** Last review of the copy on the About cluster pages (ISO date). */
export const UPDATED = "2026-12-03";

/** Title in the site pattern, "<Label> | NUS Students' Union (NUSSU)". */
export const titleFor = (label: string) => pageTitle(label);

export const ogImage = (title: string, eyebrow: string) =>
  `/og?title=${encodeURIComponent(title)}&eyebrow=${encodeURIComponent(eyebrow)}`;

/** Shared metadata: title, description, canonical, Open Graph and Twitter with the /og image. */
export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
  section,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle: string;
  section: string;
}): Metadata {
  const image = { url: ogImage(ogTitle, section), width: 1200, height: 630, alt: `${ogTitle} | ${SITE_NAME}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

