import Link from "next/link";
import type { Metadata } from "next";
import { BedDouble, BookOpen, Bath, ClipboardList, GraduationCap, School, UtensilsCrossed, Users } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, FeatureGrid, GuidePage, LogoWall, PHOTOS, PhotoCards, Split, Steps } from "@/components/blocks";
import { ASSOCIATES, LOGO_CLEAN } from "@/components/about/data";
import { pageMeta } from "@/components/pages/freshman/meta";
import { NUSSU_ABOUT, OSA_OPTIONS, halls, plainIntro } from "@/content/halls";
import { colleges } from "@/content/colleges";
import { SITE_URL } from "@/lib/site";

const PATH = "/colleges";

import { residencePhotos, shortChip } from "@/components/pages/media";
export const metadata: Metadata = pageMeta({
  label: "Colleges",
  description: "The five NUS residential colleges on the NUSSU Council: CAPT, RC4, Tembusu, Ridge View and Acacia, and how a college differs from a hall.",
  path: PATH,
  eyebrow: "Freshman",
});

const faq: FaqEntry[] = [
  { q: "What is the difference between a hall and a college?", a: "Colleges have a compulsory academic programme. Halls have an optional one." },
  { q: "Are colleges part of NUSSU?", a: "Yes. CAPT, RC4, Tembusu and Ridge View are listed as associate bodies on the NUSSU About page, and NUSSU has confirmed Acacia College as the fifth." },
  { q: "Who handles applications?", a: "The NUS Office of Student Affairs (OSA), through the Joint Residential College Admission (JRCA) portal." },
];

const crest = (name: string) => {
  const a = ASSOCIATES.find((x) => x.name === name);
  return a ? { src: LOGO_CLEAN(a.img.file), alt: `${name} logo` } : undefined;
};

export default function CollegesPage() {
  return (
    <GuidePage
      path={PATH}
      current="/freshman"
      crumbs={[{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Colleges" }]}
      hero={{
        eyebrow: "Freshman",
        title: "NUS Colleges",
        lead: "Five residential colleges sit on the NUSSU Council. A college mixes living with a compulsory academic programme.",
        chips: ["Five colleges", "Academic programme", "Apply through JRCA"],
        actions: [
          { label: "See the colleges", href: "#colleges" },
          { label: "NUS halls", href: "/halls", variant: "outline" },
        ],
        image: PHOTOS.utown,
      }}
      facts={[
        { icon: School, label: "Residential colleges", value: String(colleges.length) },
        { icon: UtensilsCrossed, label: "Meal plan", value: "Compulsory" },
        { icon: BookOpen, label: "Academic programme", value: "Compulsory" },
        { icon: ClipboardList, label: "Applications", value: "JRCA portal" },
      ]}
      faq={faq}
      sources={[
        { label: "NUS OSA hostel options", href: OSA_OPTIONS },
        { label: "NUSSU About", href: NUSSU_ABOUT },
      ]}
      related={[
        { label: "Halls", href: "/halls", text: "The six halls of residence" },
        { label: "Houses", href: "/houses", text: "The four NUS Houses" },
        { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
        { label: "Open House", href: "/open-house", text: "Meet residents and ask your questions" },
        { label: "About NUSSU", href: "/about", text: "Who the associate bodies are" },
        { label: "Student support", href: "/student-support", text: "Who to turn to when you need help" },
      ]}
      cta={{
        title: "Apply through OSA",
        text: "College applications run through the JRCA portal at the NUS Office of Student Affairs.",
        primary: { label: "OSA hostel options", href: OSA_OPTIONS },
        secondary: { label: "NUS halls", href: "/halls" },
        image: PHOTOS.utownDusk,
      }}
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NUS residential colleges",
          itemListElement: colleges.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${SITE_URL}/colleges/${c.slug}` })),
        },
      ]}
    >
      <Block id="overview">
        <Split image={PHOTOS.campusBuilding} title="Overview">
          <p>
            The NUS Office of Student Affairs (OSA) lists residential colleges as one of four types of on-campus home, next to halls of residence, houses and
            student residences.
          </p>
          <p>The NUSSU About page lists CAPT, RC4, Tembusu and Ridge View as associate bodies, and NUSSU has confirmed Acacia College as the fifth.</p>
        </Split>
      </Block>

      <Block id="colleges" title="Colleges" intro="Open a college to see its facts, events and official links.">
        <PhotoCards
          items={colleges.map((c) => ({
            title: c.name,
            text: plainIntro(c.intro),
            image: residencePhotos(c.slug)[0],
            logo: residencePhotos(c.slug)[0] ? undefined : crest(c.name),
            chips: shortChip(c.name, c.short),
            href: `/colleges/${c.slug}`,
            more: "College page",
          }))}
        />
      </Block>

      <Block id="college-life" title="College life" intro="What OSA lists for residential colleges." tone="tint">
        <FeatureGrid
          items={[
            { icon: UtensilsCrossed, title: "Meal plan", text: "Compulsory." },
            { icon: GraduationCap, title: "Academic programme", text: "Compulsory, which is not required for exchange students." },
            { icon: Users, title: "Hostel activities", text: "Colleges run hostel activities." },
            { icon: Bath, title: "Toilets", text: "Common and shared." },
            { icon: BedDouble, title: "Rooms", text: "Only Ridge View has both single and double rooms." },
          ]}
        />
      </Block>

      <Block id="colleges-and-halls">
        <Split
          image={PHOTOS.sportsCentre}
          title="Colleges and halls"
          actions={[{ label: "Halls guide", href: "/halls" }]}
        >
          <p>
            Halls keep the academic programme optional. If you want classes built into daily life, compare the colleges. If you want a hall&apos;s sports,
            performing arts and committee culture, read the <Link href="/halls">halls guide</Link>.
          </p>
        </Split>
        <div style={{ marginTop: 64 }}>
          <LogoWall
            columns={6}
            items={halls.flatMap((h) => {
              const c = crest(h.name);
              return c ? [{ name: h.name, logo: c.src, href: `/halls/${h.slug}` }] : [];
            })}
          />
        </div>
      </Block>

      <Block
        id="applying"
        title="Applying"
        tone="tint"
        intro="Windows change each year, so use the OSA page for current dates."
        action={{ label: "OSA hostel options", href: OSA_OPTIONS }}
      >
        <Steps
          columns={3}
          items={[
            { title: "Apply through JRCA", text: "OSA runs college admissions through the Joint Residential College Admission (JRCA) portal." },
            { title: "Appeal if you miss it", text: "OSA has appeal routes for people who miss the main window." },
            { title: "Look for bursaries", text: "OSA lists bursaries and scholarships for college residents." },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
