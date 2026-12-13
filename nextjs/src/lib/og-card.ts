/**
 * Link preview card for every page without its own photo: the shared page layout (logo top left, title,
 * one-line description, url bottom left, orange bar on the left), drawn by the /og route.
 * Every page helper builds its image with ogCardImage(), so a new page needs nothing extra.
 */
export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Description as printed on the card: about 110 to 130 characters, cut at a sentence break and never mid-word.
 * Order: the last full sentence that fits; else the lead before a colon ("The six halls of residence: ..."), so a
 * list is never shown half done; else a comma close to the limit; else the last whole word, with an ellipsis.
 */
export function ogCardText(description: string, max = 130): string {
  const t = description.replace(/\s+/g, " ").replace(/([.!?])\1+/g, "$1").trim();
  if (t.length <= max) return t;
  const last = (re: RegExp, min: number) => [...t.matchAll(re)].map((m) => m.index ?? 0).filter((i) => i >= min && i < max).pop();
  const sentence = last(/[.!?](?=\s|$)/g, 40);
  if (sentence !== undefined) return t.slice(0, sentence + 1);
  const colon = last(/:(?=\s)/g, 40);
  if (colon !== undefined) return `${t.slice(0, colon)}.`;
  const comma = last(/,(?=\s)/g, 95);
  if (comma !== undefined) return `${t.slice(0, comma)}.`;
  const words = t.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:]+$/, "");
  return `${words.replace(/(\s+(and|or|the|a|an|of|to|for|with|in|on|at|by|from|is|are|as|that|which|who))+$/i, "")}\u2026`;
}

/** Relative URL of the card: /og?title=...&desc=...&path=... (1200x630 PNG). */
export function ogCardPath(title: string, description: string, path: string): string {
  const q = new URLSearchParams({ title: title.trim(), desc: ogCardText(description), path });
  return `/og?${q.toString()}`;
}

/** Open Graph / Twitter image entry for a page: its short title, its meta description and its path. */
export function ogCardImage({ title, description, path, alt }: { title: string; description: string; path: string; alt?: string }) {
  return { url: ogCardPath(title, description, path), ...OG_SIZE, type: "image/png", alt: alt ?? `${title}, NUSSU` };
}
