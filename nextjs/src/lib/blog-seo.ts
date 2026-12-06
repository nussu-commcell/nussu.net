import type { Metadata } from "next";
import type { BlogPost } from "@/content/blog";
import { shortDate } from "@/content/blog";
import { blogOgUrl } from "./blog-og";
import { OG_SIZE, SEO, abs, orgRef } from "./seo";
import { SITE_NAME, pageTitle } from "./site";

/** Link preview: a real NUS photo with the NUSSU logo (public/og/blog/*.jpg, made by scripts/og-blog.mjs). */
const ogFor = (post: BlogPost) => ({ url: blogOgUrl(post), ...OG_SIZE, type: "image/jpeg", alt: `${post.title}, NUSSU` });

/** Title tag: "NUS This Week, 7 Oct 2024 | NUS Students' Union (NUSSU)" (under 60 characters). The 8 posts that were
 * already live keep the topical titles and descriptions written for them in seo.ts. */
export function postMetadata(post: BlogPost): Metadata {
  const path = `/blog/${post.slug}`;
  const legacy = SEO[path];
  const title = legacy?.title ?? pageTitle(`NUS This Week, ${shortDate(post.iso)}`);
  const description = legacy?.description ?? post.excerpt;
  const img = ogFor(post);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: post.index ? undefined : { index: false, follow: true },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      publishedTime: post.iso,
      images: [img],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: img.url, alt: img.alt }] },
  };
}

/** BlogPosting for one issue. */
export function postSchema(post: BlogPost) {
  const url = abs(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: SEO[`/blog/${post.slug}`]?.description ?? post.excerpt,
    datePublished: post.iso,
    dateModified: post.iso,
    inLanguage: "en-SG",
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: abs(post.cover?.src ?? post.banner ?? ogFor(post).url),
    author: orgRef,
    publisher: orgRef,
    isPartOf: { "@type": "Blog", "@id": abs("/blog"), name: "NUSSU weekly updates" },
    articleSection: post.label ?? "This Week",
  };
}
