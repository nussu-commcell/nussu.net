import type { BlogPost } from "@/content/blog";
import pool from "@/content/blog-og.json";

type Theme = { id: string; match: string[]; photos: string[] };

const compile = (themes: Theme[]) => themes.map((t) => ({ ...t, re: t.match.map((m) => new RegExp(m, "i")) }));
const THEMES = compile(pool.themes);
const WEEK_THEMES = compile(pool.weekThemes);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Photo key (file name in public/og/blog, without .jpg) for one issue's link preview.
 * The issues are weekly roundups of posters, so there is no single photo of their own: the item titles pick a theme
 * (RAG & Flag, camps, volunteering, ...), and the week number picks one of that theme's real NUS photos.
 */
export function blogOgPhoto(post: Pick<BlogPost, "topics" | "iso" | "label">): string {
  let best: { photos: string[]; score: number } | undefined;
  for (const t of THEMES) {
    let score = 0;
    post.topics.forEach((title, i) => {
      for (const re of t.re) if (re.test(title)) score += i === 0 ? 2 : 1;
    });
    if (score > 0 && (!best || score > best.score)) best = { photos: t.photos, score };
  }
  if (!best) {
    const label = post.label ?? "";
    const wt = WEEK_THEMES.find((t) => t.re.some((re) => re.test(label)));
    best = { photos: wt ? wt.photos : pool.fallback, score: 0 };
  }
  const week = Math.floor(Date.parse(post.iso) / WEEK_MS);
  return best.photos[week % best.photos.length];
}

export const blogOgUrl = (post: Pick<BlogPost, "topics" | "iso" | "label">) => `/og/blog/${blogOgPhoto(post)}.jpg`;
