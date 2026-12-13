import type { Metadata } from "next";
import { pageTitle } from "@/lib/site";
import { ogCardImage } from "@/lib/og-card";

/** Page title in the site pattern from pageTitle(). */
export const titleFor = (label: string) => pageTitle(label);

/** Metadata for a new SEO page: title, description, canonical, Open Graph and Twitter with the /og image. */
export function pageMeta({ label, description, path }: { label: string; description: string; path: string }): Metadata {
  const title = titleFor(label);
  const image = ogCardImage({ title: label, description, path });
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
