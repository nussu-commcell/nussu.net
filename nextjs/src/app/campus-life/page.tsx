import type { Metadata } from "next";
import { CalendarDays, Home, Tent, Users } from "lucide-react";
import { Block, ExploreTiles, GuideFrame, PHOTOS, PhotoCards, PhotoGallery, PhotoHero, type GalleryPhoto } from "@/components/blocks";
import { Breadcrumbs } from "@/components/ds";
import { HIGHLIGHT_ROWS, KEY_EVENTS } from "@/components/campus-life/data";
import { SEO, seoMetadata } from "@/lib/seo";

const PATH = "/campus-life";

export const metadata: Metadata = seoMetadata(PATH);

/** Crop points of the original Framer page, per photo (everything else is centred). */
const PHOTO_POS: Record<string, string> = {
  "B6AUgOEAnbpchjk6KUSCTHpUiHk.jpg": "right center",
  "QYykCDjac14z3MFvxmwqZEsTYwM.jpg": "right center",
  "aCCSuZogTQB8107g6EghqLgnH5Y.jpg": "left top",
  "uqkCuWhVLRyHeFp5tQvcrSTAUpk.jpg": "43.4% 50.3%",
  "vsrLaize1kD0RRybXJLlSN5qeAk.jpg": "74.5% 51.1%",
  "kYkIJiPyGGcdeNc1ka9kPc6iKa0.jpg": "right center",
  "c2bWxh0Iu9xFanG1fbUVKlYl1o.jpg": "74.5% 51.1%",
  "rqQNu14mW8e6Ao61sJIYKgpq9lw.jpg": "right center",
  "VhzQ30I149pQ07WiGo1h35bMW4.jpg": "74.5% 51.1%",
  "I0uCApCu3FFATrxW5oeefvorYL8.jpg": "right center",
};

const EVENT_TEXT: Record<string, { alt: string; meta: string; text: string }> = {
  "/work/supernova": { alt: "Supernova concert stage and crowd", meta: "Concert night", text: "NUSSU's concert night." },
  "/work/student-life-fair": { alt: "Students visiting club booths at the Student Life Fair", meta: "Fair", text: "Meet 200+ student groups in one place." },
  "/work/exam-welfare-pack": { alt: "Students collecting Exam Welfare Packs", meta: "Welfare", text: "Free packs before exams." },
  "/work/freshman-welfare-gift": { alt: "Freshmen holding their NUSSU welfare gift", meta: "Welfare", text: "A free T-shirt for every freshman." },
  "/work/union-camp": { alt: "Union Camp participants on the beach", meta: "Camp", text: "NUSSU's orientation camp for freshmen." },
  "/work/rag-flag": { alt: "RAG Day performers in colourful costumes", meta: "Charity", text: "NUS's charity performance and flag day." },
};

const seen = new Set<string>();
const GALLERY: GalleryPhoto[] = HIGHLIGHT_ROWS.flatMap((r) => r.photos)
  .filter((p) => (seen.has(p.img) ? false : (seen.add(p.img), true)))
  .map((p, i) => ({
    src: `/framer/${p.img}`,
    alt: `NUSSU event highlight ${i + 1}`,
    w: p.w,
    h: p.h,
    position: PHOTO_POS[p.img],
  }));

export default function CampusLifePage() {
  return (
    <GuideFrame
      path={PATH}
      current={PATH}
      crumbs={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]}
      hero={
        <PhotoHero
          eyebrow="Events and student groups"
          title="Campus Life"
          lead="Find and attend events, browse and join organizations, and showcase your involvement. Supernova, Student Life Fair, Union Camp, welfare gifts and RAG & Flag are all run by the NUS Students' Union."
          actions={[
            { label: "Events", href: "/events" },
            { label: "Clubs", href: "/clubs", variant: "outline" },
          ]}
          image={PHOTOS.studentLifeFair2}
          breadcrumbs={<Breadcrumbs items={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]} />}
        />
      }
      facts={[
        { icon: CalendarDays, label: "Key events", value: "Six, all year round" },
        { icon: Users, label: "Clubs", value: "14 constituent clubs" },
        { icon: Tent, label: "Student Life Fair", value: "200+ student groups" },
        { icon: Home, label: "Home on campus", value: "Yusof Ishak House" },
      ]}
      related={[
        { label: "Freshman", href: "/freshman" },
        { label: "Resources", href: "/resources" },
        { label: "About", href: "/about" },
        { label: "Campus tour", href: "/campus-tour" },
      ]}
      relatedTitle="Related pages"
      cta={{
        title: "Join a club",
        text: "Browse the 14 constituent clubs, see what they run and find the one that fits you.",
        primary: { label: "Clubs", href: "/clubs" },
        secondary: { label: "Events", href: "/events" },
        image: PHOTOS.recruitment,
      }}
    >
      <Block id="key-events" title="Key events" intro="Six events NUSSU runs for the whole NUS community.">
        <PhotoCards
          items={KEY_EVENTS.map((e) => {
            const t = EVENT_TEXT[e.href];
            return {
              title: e.title.trim(),
              image: { src: `/framer/${e.img}`, alt: t.alt },
              meta: t.meta,
              text: t.text,
              href: e.href,
              more: "Read more",
            };
          })}
        />
      </Block>

      <Block id="highlights" title="Event highlights" intro="Moments from NUSSU events on campus.">
        <PhotoGallery items={GALLERY} />
      </Block>

      <Block id="explore" title="Explore" intro="Everything on campus life, in one place.">
        <ExploreTiles
          items={[
            { href: "/clubs", label: "Clubs", text: "The 14 constituent clubs" },
            { href: "/events", label: "Events", text: "RAG & Flag, Supernova and more" },
            { href: "/yusof-ishak-house", label: "Yusof Ishak House", text: "The Union's home on campus" },
            { href: "/campus-guide", label: "Campus guide", text: "Find your way around NUS" },
            { href: "/blog", label: "Blog", text: "Every weekly NUSSU post" },
          ]}
        />
      </Block>
    </GuideFrame>
  );
}
