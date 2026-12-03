import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

/** Metadata for the Campus Life pages. `title` is the full tag (under 60 chars), shown as written. */
export function campusMetadata({
  title,
  description,
  path,
  ogTitle,
  eyebrow = "Campus Life",
}: {
  title: string;
  description: string;
  path: string;
  ogTitle: string;
  eyebrow?: string;
}): Metadata {
  const url = `/og?title=${encodeURIComponent(ogTitle)}&eyebrow=${encodeURIComponent(eyebrow)}`;
  const image = { url, width: 1200, height: 630, alt: `${ogTitle}, NUSSU` };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [url] },
  };
}
