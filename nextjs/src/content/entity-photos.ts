/**
 * Real photos of each club and residence, found on their own sites, posts and Wikimedia Commons (source and licence
 * per photo in entity-photos/*.json). A page with no photo of its own shows its crest instead: never another body's
 * photo or a generic campus shot (Edward, 4 Dec 2026).
 */
import clubs from "./entity-photos/clubs.json";
import residences from "./entity-photos/residences.json";

export type EntityPhoto = { src: string; alt: string; position?: string };
type Shot = { file: string; alt: string; position?: string };

const toPhotos = (shots: Shot[] | undefined): EntityPhoto[] =>
  (shots ?? []).map((s) => ({ src: s.file, alt: s.alt, ...(s.position ? { position: s.position } : {}) }));

export function clubShots(slug: string): EntityPhoto[] {
  return toPhotos((clubs as Record<string, Shot[]>)[slug]);
}

export function residenceShots(slug: string): EntityPhoto[] {
  return toPhotos((residences as Record<string, Shot[]>)[slug]);
}

/** First own photo for an entity page path (/clubs/x, /halls/x, /colleges/x, /houses/x), if there is one. */
export function entityPhotoForPath(href: string): EntityPhoto | undefined {
  const m = href.match(/^\/(clubs|halls|colleges|houses)\/([^/#?]+)/);
  if (!m) return undefined;
  return (m[1] === "clubs" ? clubShots(m[2]) : residenceShots(m[2]))[0];
}
