/**
 * Real NUSSU and NUS photos for the designed pages. Files live in /public/images/nussu (webp, max 1600px, under
 * 250 KB), converted from the photos of the original Framer pages (public/framer) and NUSSU's own Instagram posts.
 * Alt text says only what is in the picture, never which club or hall it shows unless the source says so.
 */
import { pageInfo } from "@/content/pages";
import { entityPhotoForPath } from "@/content/entity-photos";

/** `fit: "contain"` shows the whole picture on a plain panel (crests and logos). */
export type Photo = { src: string; alt: string; position?: string; fit?: "contain" };

const p = (file: string, alt: string, position?: string): Photo => ({ src: `/images/nussu/${file}.webp`, alt, position });

export const PHOTOS = {
  welfarePacks: p("welfare-packs", "Two students holding NUSSU welfare pack bags"),
  welfareQueue: p("welfare-pack-queue", "Students collecting NUSSU Exam Welfare Packs"),
  freshmanGift: p("freshman-gift", "Students with NUSSU freshman welfare gift bags"),
  freshmanGift2: p("freshman-gift-2", "Freshmen holding their NUSSU welfare gift"),
  unionCamp: p("union-camp", "Union Camp participants in a tug of war on the beach"),
  unionCampCrowd: p("union-camp-crowd", "A crowd of students cheering at a NUSSU night event"),
  ragFlag: p("rag-flag", "RAG Day performers in colourful costumes"),
  ragDay: p("rag-day", "RAG & Flag performers dancing on stage"),
  ragPerformers: p("rag-performers", "Students performing at RAG Day"),
  ragFloat: p("rag-float", "Performers celebrating in front of a RAG Day float"),
  studentLifeFair: p("student-life-fair", "Students visiting club booths at the Student Life Fair"),
  studentLifeFair2: p("student-life-fair-2", "The Student Life Fair seen from above, crowded with club booths"),
  boothGame: p("booth-game", "Students trying a game at a student group's booth"),
  supernova: p("supernova", "Supernova concert stage and crowd"),
  supernovaStage: p("supernova-stage", "A performer on the Supernova stage at night"),
  concertNight: p("concert-night", "Students at an outdoor night concert at NUS"),
  glowsticks: p("glowsticks", "A crowd with glow sticks at a NUSSU concert"),
  recruitment: p("recruitment-booths", "Students signing up at recruitment booths"),
  council: p("nussu-council", "Members of the NUSSU Council in a group photo"),
  workshop: p("workshop-group", "Students at a workshop with sticky-note boards"),
  workshopRoom: p("workshop-room", "Students in an interactive workshop"),
  treePlanting: p("tree-planting", "Students planting a tree on campus"),
  treePlanting2: p("tree-planting-2", "Two volunteers planting a sapling"),
  natureWalk: p("nature-walk", "Students on a nature walk among the trees"),
  stargazing: p("stargazing", "Students looking through telescopes outdoors"),
  campusSign: p("campus-sign", "The NUS sign at Kent Ridge, surrounded by greenery"),
  nusSign: p("nus-sign", "The orange NUS sign against a blue sky"),
  utownDusk: p("utown-dusk", "University Town at dusk"),
  utown: p("utown", "University Town buildings and lawn"),
  sportsCentre: p("sports-centre", "The University Sports Centre at dusk"),
  campusBuilding: p("campus-building", "A modern building on the NUS campus"),
  yih: p("yih", "Yusof Ishak House, the home of NUSSU"),
  uhc: p("uhc", "The University Health Centre sign"),
  counselling: p("counselling", "Two people talking in a quiet counselling room"),
  library: p("library", "Book stacks in an NUS library"),
  studyLaptops: p("study-laptops", "Students studying together with laptops"),
  studyWriting: p("study-writing", "Students writing notes while studying"),
  nusFolder: p("nus-folder", "An NUS folder held in hand"),
  awards: p("award-plaques", "Award plaques on a table"),
  studentsWalking: p("students-walking", "Students walking along a campus corridor"),
  studyTable: p("study-table", "Students working together at a table"),
  graduation: p("graduation", "NUS graduates celebrating with flowers"),
  openHouse: p("open-house", "Mascots at the NUS120 Open House 2025"),
  homecoming: p("homecoming", "NUS mascots at a homecoming welcome in University Town"),
  lionDance: p("lion-dance", "A lion dance performance on campus"),
  wushu: p("wushu", "A wushu athlete mid-kick in competition"),
  badminton: p("badminton", "A doubles badminton match"),
  basketball: p("basketball", "Students playing basketball"),
  danceStage: p("dance-stage", "Dancers performing on stage"),
  culturalShow: p("cultural-performance", "A cultural dance performance on stage"),
  festivalDance: p("festival-dance", "Students dancing in festival costumes"),
  cheer: p("cheer", "A cheerleading routine under a tent"),
  orientationBeach: p("orientation-beach", "Freshmen at an orientation activity by the sea"),
  orientationTeam: p("orientation-team", "An orientation group joining hands on the beach"),
  freshmenMascot: p("freshmen-mascot", "Freshmen posing with the NUS lion mascot"),
  mascotFriends: p("mascot-friends", "Students with the NUS lion mascot"),
  foosball: p("foosball", "Students playing foosball"),
  plushies: p("plushies", "NUS lion and mascot plush toys"),
  gong: p("gong", "A student striking a gong next to a lion dance head"),
  exchange: p("exchange-booth", "Students posing with an Exchange@NUS photo frame"),
  run: p("run", "Runners crossing a finish line on campus"),
  hawker: p("hawker", "Stall owners at an NUS canteen"),
  nursing: p("nursing", "A nursing student practising patient care"),
  lifelong: p("lifelong-learning", "People talking at a lifelong learning event"),
  mascotFinish: p("mascot-finish", "Mascots at a campus finish line"),
  nusBuilding: p("nus-building-sign", "An NUS sign in front of a faculty building"),
  fieldFriends: p("field-friends", "Three students on a campus field"),
  stageFlags: p("stage-flags", "A stage with fireworks and flags at a student event"),
  explainer1: p("ig-explainer-1", "NUSSU explainer: what is happening inside the NUS Students' Union"),
  explainer2: p("ig-explainer-2", "NUSSU explainer: what NUSSU is and what it does"),
  explainer3: p("ig-explainer-3", "NUSSU explainer: the NUSSU Council"),
  explainer4: p("ig-explainer-4", "NUSSU explainer: the 14 constituent clubs"),
  explainer5: p("ig-explainer-5", "NUSSU explainer: the Executive Committee representatives"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

/** Logos already in /public/framer (from the About page). */
export const LOGO = (file: string) => `/framer/${file}`;

/** Photo for a page path (RelatedCards uses it so every related link has a picture). The map lives in content/pages.ts. */
export function photoForPath(href: string): Photo {
  const own = entityPhotoForPath(href);
  if (own) return own;
  return PHOTOS[pageInfo(href)?.photo ?? "campusSign"];
}
