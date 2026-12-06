import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { clubs } from "@/content/clubs";
import { colleges } from "@/content/colleges";
import { committees } from "@/content/committees";
import { halls } from "@/content/halls";
import { FAQ_TOPICS } from "@/content/faq";
import { houses } from "@/content/houses";
import { work } from "@/content/work";
import { SITE_URL } from "@/lib/site";

/**
 * Every indexable route with a priority: the five main pages first, then the hubs and guides, then the entity pages
 * (one per slug in src/content/*.ts), events and blog posts, then the legal pages.
 * Left out on purpose: /ds-demo (noindex), /og (image route), the 404 page.
 */
const entries: [string, number][] = [
  ["/", 1],
  ["/about", 0.9],
  ["/freshman", 0.9],
  ["/campus-life", 0.9],
  ["/resources", 0.9],
  // Hubs and guides
  ["/clubs", 0.8],
  ["/halls", 0.8],
  ["/houses", 0.8],
  ["/colleges", 0.8],
  ["/committees", 0.8],
  ["/events", 0.8],
  ["/blog", 0.7],
  ["/yusof-ishak-house", 0.8],
  ["/open-house", 0.8],
  ["/freshman-guide", 0.8],
  ["/student-support", 0.8],
  ["/faq", 0.8],
  ["/history", 0.7],
  ["/get-involved", 0.7],
  ["/welfare", 0.7],
  ["/funding", 0.7],
  ["/academic-calendar", 0.7],
  ["/campus-guide", 0.7],
  ["/sustainability", 0.6],
  ["/partnerships", 0.6],
  ["/feedback", 0.6],
  ["/fop", 0.7],
  ["/yih-reopening", 0.7],
  ["/campus-tour", 0.7],
  // Entity pages
  ...clubs.map((c): [string, number] => [`/clubs/${c.slug}`, 0.6]),
  ...halls.map((h): [string, number] => [`/halls/${h.slug}`, 0.6]),
  ...houses.map((h): [string, number] => [`/houses/${h.slug}`, 0.6]),
  ...colleges.map((c): [string, number] => [`/colleges/${c.slug}`, 0.6]),
  ...committees.map((c): [string, number] => [`/committees/${c.slug}`, 0.6]),
  ...FAQ_TOPICS.map((t): [string, number] => [`/faq/${t.slug}`, 0.6]),
  // Events and posts
  ...work.map((w): [string, number] => [`/work/${w.slug}`, 0.6]),
  ...[2024, 2025, 2026].map((y): [string, number] => [`/events/${y}`, 0.6]),
  // Issues that mostly repeat earlier ones are noindex and stay out of the sitemap.
  ...posts.filter((p) => p.index).map((p): [string, number] => [`/blog/${p.slug}`, 0.4]),
  // Legal
  ["/privacy", 0.3],
  ["/accessibility", 0.3],
];

const issueDate = new Map(posts.map((p) => [`/blog/${p.slug}`, p.iso]));

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(([path, priority]) => ({ url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`, priority, lastModified: issueDate.get(path) }));
}
