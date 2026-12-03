import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { work } from "@/content/work";
import { SITE_URL } from "@/lib/site";

const pages = ["/", "/about", "/resources", "/freshman", "/campus-life", "/fop", "/yih-reopening", "/campus-tour"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...work.map((w) => `/work/${w.slug}`), ...posts.map((p) => `/blog/${p.slug}`)].map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  }));
}
