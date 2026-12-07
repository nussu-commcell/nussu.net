import { clubs } from "@/content/clubs";
import { clubEvents } from "@/content/club-events";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Public clubs feed: the NUSSU constituent clubs with their own events. */
export function GET() {
  const out = clubs.map((c) => ({
    slug: c.slug,
    name: c.name,
    short: c.short,
    kind: c.kind,
    serves: c.serves,
    intro: c.intro,
    join: c.join,
    links: c.links,
    url: `${SITE_URL}/clubs/${c.slug}`,
    events: clubEvents(c.slug),
  }));
  return Response.json(
    {
      source: SITE_URL,
      note: "NUSSU constituent clubs. Facts come from each club's own pages and channels; check the club for current details.",
      count: out.length,
      clubs: out,
    },
    { headers: { "access-control-allow-origin": "*", "cache-control": "public, max-age=3600" } },
  );
}
