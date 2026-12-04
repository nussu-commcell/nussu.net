import type { Metadata } from "next";
import { CalendarDays, Eye, Landmark, Megaphone, Target, UsersRound, Building2, Library } from "lucide-react";
import { Block, FeatureGrid, Figure, GuidePage, LogoTiles, MessageQuote, PHOTOS, PeopleGrid, Stats, Chips, type LogoTile } from "@/components/blocks";
import { ASSOCIATES, CLUBS, COMMITTEES, HOLDERS, IMG, MESSAGE, MISSION, STATS, VISION, WORDS, type Club } from "@/components/about/data";
import { HUB_GUIDES } from "@/content/guides";
import { SITE_URL } from "@/lib/site";
import { SEO, abs, orgRef, seoMetadata } from "@/lib/seo";

const PATH = "/about";
export const metadata: Metadata = seoMetadata(PATH);

const tiles = (list: Club[]): LogoTile[] => list.map((c) => ({ name: c.name, src: IMG(c.img.file), href: c.href, fit: c.fit }));
const letter = MESSAGE.join("").replaceAll("<a href=", '<a target="_blank" rel="noopener noreferrer" href=');

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About NUSSU",
  description: SEO[PATH].description,
  url: abs(PATH),
  inLanguage: "en-SG",
  about: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL, ...orgRef },
};

export default function AboutPage() {
  return (
    <GuidePage
      path={PATH}
      current={PATH}
      crumbs={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]}
      schema={[aboutSchema]}
      hero={{
        eyebrow: "Since 1949",
        title: "About",
        lead: "NUSSU amplifies students' voices and fosters collaboration with the university administration.",
        actions: [
          { label: "Get involved", href: "/get-involved" },
          { label: "History", href: "/history", variant: "outline" },
        ],
        image: { ...PHOTOS.council, position: "center 40%" },
        photoTag: { label: "The NUSSU Council", tone: "light" },
      }}
      related={HUB_GUIDES[PATH]}
      relatedTitle="Guides"
      relatedCount={8}
      cta={{
        title: "Get involved",
        text: "NUSSU is run by students. Committees, camps and clubs open their calls every year.",
        primary: { label: "Get involved", href: "/get-involved" },
        secondary: { label: "Committees", href: "/committees" },
        image: PHOTOS.recruitment,
      }}
    >
      <Block
        id="what-we-do"
        title="What NUSSU does"
        intro="NUSSU is a student-run institution that represents over 30,000 full-time NUS undergraduates. It takes the student voice to the University Administration, and its work falls into three parts."
      >
        <FeatureGrid
          items={[
            { icon: CalendarDays, title: "Events", text: "RAG & Flag, Union Camp, Student Life Fair and Supernova, plus welfare packs and gifts across the year.", href: "/campus-life", more: "Campus life" },
            { icon: Megaphone, title: "Advocacy", text: "Takes the student voice to the University Administration on university-related matters.", href: "/feedback", more: "Give feedback" },
            { icon: Landmark, title: "Governance", text: "The Council, the Executive Committee and the constituent clubs set how the Union is run.", href: "/committees", more: "Committees" },
          ]}
        />
      </Block>

      <Block id="numbers" title="In numbers" tone="tint">
        <Stats items={STATS.map((x) => ({ value: x.amount, label: x.label.replace(/\s+/g, " ") }))} />
      </Block>

      <Block id="vision" title="Vision and mission" intro="NUSSU is committed to being a representative, inclusive and credible institution, dedicated to promoting and safeguarding the interests and welfare of NUS students.">
        <Chips items={WORDS.map((w) => ({ label: w.trim(), tone: "orange" as const }))} />
        <FeatureGrid
          columns={2}
          tone="blue"
          items={[
            { icon: Eye, title: "Our vision", text: VISION },
            { icon: Target, title: "Our mission", text: MISSION },
          ]}
        />
      </Block>

      <Block
        id="council"
        title="Council"
        intro="The NUSSU Council is the Union's top governing authority. It is made up of representatives of the NUSSU Executive Committee (Exco) and the 14 constituent clubs, and it works with the associate bodies from the hostels. Each club is overseen by a management committee."
        tone="tint"
      >
        <Figure photo={{ src: IMG("tzxr9WMt97821LNXaSmg8aniP8.jpg"), alt: "The 47th NUSSU Executive Committee in a group photo" }} caption="47th NUSSU Executive Committee" />
        <FeatureGrid
          items={[
            { icon: UsersRound, title: "Executive Committee", text: "The eight constitutional position holders who run the Union day to day.", href: "#position-holders", more: "Meet the Exco" },
            { icon: Building2, title: "14 constituent clubs", text: "Each club's President and up to three committee members serve as Council Representatives.", href: "#clubs", more: "See the clubs" },
            { icon: Library, title: "Associate bodies", text: "The halls and residential colleges that work with the Council.", href: "#associates", more: "See the halls" },
          ]}
        />
        <Figure photo={{ src: IMG("FIvlB28Zg0Wm8nhbfGshISfkfQ.png"), alt: "Organisational chart of NUSSU: the Council, the Executive Committee, the cells and the committees" }} caption="NUSSU organisational structure" contain />
      </Block>

      <Block id="position-holders" title="Position holders" intro="The constitutional positions of the 47th Executive Committee. Write to them at the addresses below.">
        <PeopleGrid items={HOLDERS.map((h) => ({ name: h.name, role: h.role, email: h.email, src: IMG(h.img.file) }))} />
      </Block>

      <Block id="president" title="President's message" tone="tint">
        <MessageQuote
          photo={{ src: IMG(HOLDERS[0].img.file), alt: "Stephen Chen Zhi Peng, NUSSU President", position: "center top" }}
          quote="I encourage you to try out something new this semester!"
          name="Stephen Chen Zhi Peng"
          role="President"
          html={letter}
        />
      </Block>

      <Block id="committees" title="Committees" intro="The teams that run NUSSU's events and welfare.">
        <LogoTiles items={tiles(COMMITTEES)} />
      </Block>

      <Block id="clubs" title="Constituent clubs" intro="The 14 constituent clubs of NUSSU.">
        <LogoTiles items={tiles(CLUBS)} />
      </Block>

      <Block id="associates" title="Associate bodies" intro="Halls and residential colleges." >
        <LogoTiles items={tiles(ASSOCIATES)} />
      </Block>
    </GuidePage>
  );
}
