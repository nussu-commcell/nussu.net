import type { Metadata } from "next";
import { pageTitle } from "@/lib/site";

/** Page title in the site pattern from pageTitle(). */
export const titleFor = (label: string) => pageTitle(label);

/** Metadata for a new SEO page: title, description, canonical, Open Graph and Twitter with the /og image. */
export function pageMeta({ label, description, path, eyebrow }: { label: string; description: string; path: string; eyebrow: string }): Metadata {
  const title = titleFor(label);
  const image = { url: `/og?title=${encodeURIComponent(label)}&eyebrow=${encodeURIComponent(eyebrow)}`, width: 1200, height: 630, alt: `${label}, NUSSU` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
