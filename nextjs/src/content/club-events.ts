/**
 * Each constituent club's own events, researched from the club's site, its Telegram channel, the weekly NUSSU emails and
 * news articles (source per event in club-events.json). NUSSU-wide events such as RAG & Flag are not listed here.
 */
import data from "./club-events.json";

export type ClubEvent = { name: string; text: string; when: string | null; href: string | null; source: string };

export function clubEvents(slug: string): ClubEvent[] {
  return ((data as Record<string, ClubEvent[]>)[slug] ?? []).map(({ name, text, when, href, source }) => ({ name, text, when, href, source }));
}
