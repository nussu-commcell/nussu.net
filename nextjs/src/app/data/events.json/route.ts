import { posts } from "@/content/blog";
import { itemsFor, type BroadcastItem } from "@/content/broadcast-items";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Public events feed: every event and notice from the weekly "This Week with NUSSU" issues, newest issue first, repeats left out. */
const plain = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const summary = (item: BroadcastItem) => {
  const para = (item.body ?? []).find((b): b is string => typeof b === "string");
  const text = para ? plain(para) : "";
  return text.length > 400 ? `${text.slice(0, 397)}...` : text;
};

export function GET() {
  const events = posts
    .slice()
    .sort((a, b) => b.iso.localeCompare(a.iso))
    .flatMap((post) =>
      itemsFor(post.code)
        .filter((item) => !item.repeat)
        .map((item) => ({
          id: `${post.code}-${item.id}`,
          title: plain(item.title),
          organiser: item.org,
          type: item.type,
          section: item.sec,
          dates: item.dates ?? null,
          venue: item.venue ?? null,
          deadline: item.deadline ?? null,
          summary: summary(item),
          links: (item.links ?? []).map((l) => ({ label: l.l, url: l.u })),
          organiserPage: item.entity ? `${SITE_URL}${item.entity.href}` : null,
          issueDate: post.iso,
          url: `${SITE_URL}/blog/${post.slug}#${item.id}`,
        })),
    );
  return Response.json(
    {
      source: SITE_URL,
      note: "Events and notices from the weekly This Week with NUSSU emails. Check the linked page or the organiser before relying on a date.",
      count: events.length,
      events,
    },
    { headers: { "access-control-allow-origin": "*", "cache-control": "public, max-age=3600" } },
  );
}
