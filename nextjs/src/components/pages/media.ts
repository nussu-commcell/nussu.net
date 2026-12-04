import { ASSOCIATES, CLUBS } from "@/components/about/data";
import { LOGO, PHOTOS, type Photo } from "@/components/blocks/photos";

/**
 * Pictures for the entity templates. Logos are the crests from the About page (public/framer). Photos are real NUS
 * and NUSSU photos chosen to match what the body does (a telescope for the Science Club, a charity run for the
 * Business Club); their alt text only says what is in the frame, never that it shows this body.
 */

const CLUB_LOGO_BY_NAME = new Map(CLUBS.map((c) => [c.name.trim().toLowerCase(), c.img.file]));
const CLUB_LOGO_ALIAS: Record<string, string> = { "medicine-and-nursing": "Medicine & Nursing Club" };

const CLUB_PHOTO: Record<string, [Photo, Photo]> = {
  "arts-and-social-sciences": [PHOTOS.ragPerformers, PHOTOS.studentLifeFair],
  business: [PHOTOS.run, PHOTOS.boothGame],
  computing: [PHOTOS.studyLaptops, PHOTOS.workshop],
  dental: [PHOTOS.studyTable, PHOTOS.studentLifeFair],
  law: [PHOTOS.library, PHOTOS.studyWriting],
  "medicine-and-nursing": [PHOTOS.nursing, PHOTOS.studentLifeFair],
  science: [PHOTOS.stargazing, PHOTOS.natureWalk],
  "design-and-engineering": [PHOTOS.awards, PHOTOS.workshopRoom],
  conservatory: [PHOTOS.culturalShow, PHOTOS.concertNight],
  "nus-college": [PHOTOS.utownDusk, PHOTOS.studyTable],
  sports: [PHOTOS.badminton, PHOTOS.basketball],
  "cultural-activities": [PHOTOS.lionDance, PHOTOS.danceStage],
  "community-service": [PHOTOS.treePlanting2, PHOTOS.treePlanting],
  "political-association": [PHOTOS.workshopRoom, PHOTOS.studentLifeFair2],
};

export function clubLogo(slug: string, name: string) {
  const file = CLUB_LOGO_BY_NAME.get((CLUB_LOGO_ALIAS[slug] ?? name).toLowerCase());
  return file ? { src: LOGO(file), alt: `${name} logo` } : undefined;
}

export function clubPhotos(slug: string): [Photo, Photo] {
  return CLUB_PHOTO[slug] ?? [PHOTOS.studentLifeFair, PHOTOS.boothGame];
}

const RES_LOGO_BY_NAME = new Map(ASSOCIATES.map((a) => [a.name.trim().toLowerCase(), a.img.file]));

export function residenceLogo(name: string) {
  const file = RES_LOGO_BY_NAME.get(name.toLowerCase());
  return file ? { src: LOGO(file), alt: `${name} crest` } : undefined;
}

/** Hall life photos (sport, performance, orientation); none of them is captioned as a particular hall. */
const RES_PHOTO: Record<string, [Photo, Photo]> = {
  eusoff: [PHOTOS.badminton, PHOTOS.orientationTeam],
  "kent-ridge": [PHOTOS.cheer, PHOTOS.orientationBeach],
  "king-edward-vii": [PHOTOS.basketball, PHOTOS.ragFloat],
  raffles: [PHOTOS.danceStage, PHOTOS.orientationTeam],
  sheares: [PHOTOS.festivalDance, PHOTOS.orientationBeach],
  temasek: [PHOTOS.wushu, PHOTOS.ragPerformers],
  capt: [PHOTOS.utown, PHOTOS.workshop],
  rc4: [PHOTOS.utownDusk, PHOTOS.studyLaptops],
  tembusu: [PHOTOS.campusBuilding, PHOTOS.workshopRoom],
  rvrc: [PHOTOS.natureWalk, PHOTOS.studyTable],
  acacia: [PHOTOS.campusSign, PHOTOS.studyTable],
  helix: [PHOTOS.utown, PHOTOS.foosball],
  lighthouse: [PHOTOS.utownDusk, PHOTOS.fieldFriends],
  pioneer: [PHOTOS.campusBuilding, PHOTOS.foosball],
  valour: [PHOTOS.sportsCentre, PHOTOS.fieldFriends],
};

export function residencePhotos(slug: string): [Photo, Photo] {
  return RES_PHOTO[slug] ?? [PHOTOS.utown, PHOTOS.orientationTeam];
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
