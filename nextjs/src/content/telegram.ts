/**
 * Official Telegram channels of NUSSU bodies (telegram-channels.json: each handle checked on its t.me page; the source of
 * each is in the file). Only verified channels are shown, as the first button in the page hero.
 */
import data from "./telegram-channels.json";

type Entry = { url: string; label: string; source: string; verified: boolean };
export type TelegramKind = "club" | "hall" | "college" | "house" | "committee" | "nussu";

export function telegramChannel(kind: TelegramKind, slug: string): { label: string; href: string } | undefined {
  const hit = ((data as Record<string, Entry[]>)[`${kind}:${slug}`] ?? []).find((e) => e.verified);
  return hit ? { label: "Telegram channel", href: hit.url } : undefined;
}
