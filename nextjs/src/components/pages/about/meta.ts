import type { Metadata } from "next";
import { SITE_NAME, pageTitle } from "@/lib/site";
import { ogCardImage } from "@/lib/og-card";

/** Last review of the copy on the About cluster pages (ISO date). */
export const UPDATED = "2026-12-03";

/** Title in the site pattern, "<Label> | NUS Students' Union (NUSSU)". */
export const titleFor = (label: string) => pageTitle(label);

/** Shared metadata: title, description, canonical, Open Graph and Twitter with the /og image. */
export function pageMetadata({
  title,
  description,
  path,
  ogTitle,
}: {
  title: string;
  description: string;
  path: string;
  ogTitle: string;
}): Metadata {
  const image = ogCardImage({ title: ogTitle, description, path, alt: `${ogTitle} | ${SITE_NAME}` });
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

