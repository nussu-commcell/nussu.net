import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";
import { ogCardImage } from "@/lib/og-card";

/** Metadata for the Campus Life pages. `title` is the full tag (under 60 chars), shown as written; `ogTitle` is the short title on the link preview card. */
export function campusMetadata({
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
  const image = ogCardImage({ title: ogTitle, description, path });
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
