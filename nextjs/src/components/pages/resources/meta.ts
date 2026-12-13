import type { Metadata } from "next";
import { ogCardImage } from "@/lib/og-card";

/**
 * Metadata for a Resources guide. `title` is the title tag (under 60 characters), `description` under 160.
 * The social image is the shared /og card (title, description, path), 1200x630.
 */
export function resourceMetadata({
  path,
  title,
  description,
  label,
}: {
  path: string;
  title: string;
  description: string;
  /** Plain label shown on the social image, e.g. "Student Support". */
  label: string;
}): Metadata {
  const image = ogCardImage({ title: label, description, path, alt: `${label}, NUS Students' Union resources` });
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: "NUS Students' Union (NUSSU)",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
