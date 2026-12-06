import { ASSOCIATES, CLUBS } from "@/components/about/data";
import { PHOTOS, type Photo } from "@/components/blocks/photos";
import { clubShots, residenceShots } from "@/content/entity-photos";

/**
 * Pictures for the entity templates. Logos are the crests from the About page (public/framer). Club and residence
 * photos are each body's own (content/entity-photos); where a body has none, its pages show the crest.
 */

const CLUB_LOGO_BY_NAME = new Map(CLUBS.map((c) => [c.name.trim().toLowerCase(), c.img.file]));
const CLUB_LOGO_ALIAS: Record<string, string> = { "medicine-and-nursing": "Medicine & Nursing Club" };

/** The crest cut out of its white square (public/images/crests), so it sits cleanly on any background. */
const CREST = (file: string) => `/images/logos/${file.replace(/\.(png|jpe?g)$/i, "")}.webp`;

export function clubLogo(slug: string, name: string) {
  const file = CLUB_LOGO_BY_NAME.get((CLUB_LOGO_ALIAS[slug] ?? name).toLowerCase());
  return file ? { src: CREST(file), alt: `${name} logo` } : undefined;
}

/** A short name as a card chip, only when it adds something the title does not already say. */
export function shortChip(name: string, short: string | undefined) {
  if (!short || name.toLowerCase().includes(short.toLowerCase())) return undefined;
  return [{ label: short, tone: "light" as const }];
}

/** The club's own photos (0 to 2). */
export function clubPhotos(slug: string): Photo[] {
  return clubShots(slug);
}

const RES_LOGO_BY_NAME = new Map(ASSOCIATES.map((a) => [a.name.trim().toLowerCase(), a.img.file]));

export function residenceLogo(name: string) {
  const file = RES_LOGO_BY_NAME.get(name.toLowerCase());
  return file ? { src: CREST(file), alt: `${name} crest` } : undefined;
}

/** The residence's own photos (0 to 2). */
export function residencePhotos(slug: string): Photo[] {
  return residenceShots(slug);
}

const COMMITTEE_PHOTO: Record<string, [Photo, Photo]> = {
  "student-welfare": [PHOTOS.welfarePacks, PHOTOS.welfareQueue],
  "student-life": [PHOTOS.unionCamp, PHOTOS.ragFlag],
  bizcom: [PHOTOS.boothGame, PHOTOS.studentLifeFair],
  "the-ridge": [PHOTOS.studyWriting, PHOTOS.campusSign],
  isr: [PHOTOS.exchange, PHOTOS.fieldFriends],
  commit: [PHOTOS.studyLaptops, PHOTOS.workshop],
  arceu: [PHOTOS.homecoming, PHOTOS.lifelong],
  "global-relations": [PHOTOS.stageFlags, PHOTOS.exchange],
  nve: [PHOTOS.workshop, PHOTOS.plushies],
  "special-projects": [PHOTOS.workshopRoom, PHOTOS.utown],
};

export function committeePhotos(slug: string): [Photo, Photo] {
  return COMMITTEE_PHOTO[slug] ?? [PHOTOS.workshop, PHOTOS.council];
}

/** A crest as a card picture (shown whole on a plain panel), for bodies with no photo of their own. */
export function crestPhoto(logo: { src: string; alt: string } | undefined): Photo | undefined {
  return logo ? { src: logo.src, alt: logo.alt, fit: "contain" } : undefined;
}
