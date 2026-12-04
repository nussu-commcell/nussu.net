import Link from "next/link";
import type { Metadata } from "next";
import { Bath, BookOpen, Building2, ClipboardList, Flag, HandHelping, Trophy, Tent, UtensilsCrossed } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Split, Stats, Steps } from "@/components/blocks";
import { ASSOCIATES, LOGO_CLEAN } from "@/components/about/data";
import { pageMeta } from "@/components/pages/freshman/meta";
import { NUSSU_ABOUT, OSA_OPTIONS, halls, plainIntro } from "@/content/halls";
import { SITE_URL } from "@/lib/site";

const PATH = "/halls";

import { residencePhotos, shortChip } from "@/components/pages/media";
export const metadata: Metadata = pageMeta({
  label: "Halls",
  description: "The six NUS halls of residence on the NUSSU Council: Eusoff, Kent Ridge, King Edward VII, Raffles, Sheares and Temasek, and how to apply.",
  path: PATH,
  eyebrow: "Freshman",
});

const faq: FaqEntry[] = [
  { q: "How many halls does NUS have?", a: "Six halls of residence: Eusoff, Kent Ridge, King Edward VII, Raffles, Sheares and Temasek." },
  { q: "Are halls part of NUSSU?", a: "Yes. The six halls are listed on the NUSSU About page as associate bodies, together with residential colleges. NUSSU has also confirmed the four Houses and Acacia College." },
  { q: "Who handles hostel applications?", a: "The NUS Office of Student Affairs (OSA), not NUSSU." },
  { q: "Is a meal plan compulsory?", a: "OSA lists a compulsory meal plan for halls of residence and for residential colleges." },
  { q: "Which hall is best?", a: "That depends on what you want. Compare the pages here, watch each hall's virtual tour and talk to residents at Open House." },
];

const crest = (name: string) => {
  const a = ASSOCIATES.find((x) => x.name === name);
  return a ? { src: LOGO_CLEAN(a.img.file), alt: `${name} logo` } : undefined;
};

export default function HallsPage() {
  return (
    <GuidePage
      path={PATH}
      current="/freshman"
      crumbs={[{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Halls" }]}
      hero={{
        eyebrow: "Freshman",
        title: "NUS Halls",
        lead: "Six halls of residence sit on the NUSSU Council. Start here if you are choosing where to live.",
        chips: ["Six halls", "Inter-Hall Games", "Apply through OSA"],
        actions: [
          { label: "See the halls", href: "#halls" },
          { label: "Residential colleges", href: "/colleges", variant: "outline" },
        ],
        image: PHOTOS.utownDusk,
      }}
      facts={[
        { icon: Building2, label: "Halls of residence", value: String(halls.length) },
        { icon: UtensilsCrossed, label: "Meal plan", value: "Compulsory" },
        { icon: BookOpen, label: "Academic programme", value: "Optional" },
        { icon: ClipboardList, label: "Applications", value: "NUS Office of Student Affairs" },
      ]}
      faq={faq}
      sources={[
        { label: "NUS OSA hostel options", href: OSA_OPTIONS },
        { label: "NUSSU About", href: NUSSU_ABOUT },
      ]}
      related={[
        { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
        { label: "Residential colleges", href: "/colleges", text: "CAPT, RC4, Tembusu, Ridge View and Acacia" },
        { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
        { label: "Open House", href: "/open-house", text: "Meet residents and ask your questions" },
        { label: "About NUSSU", href: "/about", text: "Who the associate bodies are" },
        { label: "Student support", href: "/student-support", text: "Who to turn to when you need help" },
      ]}
      cta={{
        title: "Apply through OSA",
        text: "Hostel applications run through the NUS Office of Student Affairs.",
        primary: { label: "OSA hostel options", href: OSA_OPTIONS },
        secondary: { label: "Residential colleges", href: "/colleges" },
        image: PHOTOS.sportsCentre,
      }}
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NUS halls of residence",
          itemListElement: halls.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: `${SITE_URL}/halls/${h.slug}` })),
        },
      ]}
    >
      <Block id="overview">
        <Split image={PHOTOS.campusSign} title="Overview">
          <p>
            The NUS Office of Student Affairs (OSA) groups on-campus homes into four types: halls of residence, houses, residential colleges and student
            residences. Living on campus puts you close to classes, sports facilities and libraries, in a multinational community.
          </p>
          <p>
            NUS has six halls of residence, four <Link href="/houses">Houses</Link> and five <Link href="/colleges">residential colleges</Link>. All fifteen sit
            on the NUSSU Council as associate bodies: the About page lists the six halls and four colleges, and NUSSU has confirmed the four Houses and Acacia
            College. Halls compete in the Inter-Hall Games, take part in RAG &amp; Flag and run their own orientation camps.
          </p>
        </Split>
      </Block>

      <Block>
        <Stats
          items={[
            { value: "6", label: "Halls of residence" },
            { value: "4", label: "Houses" },
            { value: "5", label: "Residential colleges" },
            { value: "15", label: "Associate bodies on the NUSSU Council" },
          ]}
        />
      </Block>

      <Block id="halls" title="Halls" intro="Open a hall to see its facts, events and official links.">
        <PhotoCards
          items={halls.map((h) => ({
            title: h.name,
            text: plainIntro(h.intro),
            image: residencePhotos(h.slug)[0],
            logo: residencePhotos(h.slug)[0] ? undefined : crest(h.name),
            chips: shortChip(h.name, h.short),
            href: `/halls/${h.slug}`,
            more: "Hall page",
          }))}
        />
      </Block>

      <Block id="choosing" title="Choosing" intro="OSA's own summary of the options shows the main differences." tone="tint">
        <FeatureGrid
          items={[
            {
              icon: UtensilsCrossed,
              title: "Meal plan",
              text: (
                <>
                  <strong>Halls:</strong> Compulsory.
                  <br />
                  <strong>Residential colleges:</strong> Compulsory.
                </>
              ),
            },
            {
              icon: BookOpen,
              title: "Academic programme",
              text: (
                <>
                  <strong>Halls:</strong> Optional.
                  <br />
                  <strong>Residential colleges:</strong> Compulsory, not for exchange students.
                </>
              ),
            },
            {
              icon: Bath,
              title: "Toilets",
              text: (
                <>
                  <strong>Halls:</strong> Common.
                  <br />
                  <strong>Residential colleges:</strong> Common and shared.
                </>
              ),
            },
          ]}
        />
      </Block>

      <Block id="ask-yourself" title="Ask yourself">
        <Steps
          items={[
            { title: "Classes", text: "Do you want classes built into daily life, or an optional programme?" },
            { title: "Activities", text: "Do you want sport, performing arts, leadership or community work? Every hall runs teams and committees in these." },
            { title: "Traditions", text: "Which hall has the traditions you like? Read its page and watch its virtual tour." },
            { title: "Distance", text: "How close do you want to be to your faculty and to UTown?" },
          ]}
        />
      </Block>

      <Block id="open-house">
        <Split
          reverse
          image={PHOTOS.utown}
          title="Open House"
          actions={[{ label: "Open House", href: "/open-house" }]}
        >
          <p>
            Visit during <Link href="/open-house">Open House</Link>, when OSA Residential Life has a booth, and ask residents what a normal week looks like.
          </p>
        </Split>
      </Block>

      <Block id="hall-life" title="Hall life" tone="tint">
        <FeatureGrid
          tone="blue"
          items={[
            {
              icon: Tent,
              title: "Orientation camps",
              text: "In the 2026 programme, Hostels' Engagement Camps ran from 2 to 12 June and Orientation Week (Hostels) Camps from 28 July to 2 August.",
            },
            {
              icon: Flag,
              title: "RAG & Flag",
              text: "Hostels collect donations on Flag Day (1 August in 2026) and perform on RAG Day (8 August 2026, UTown).",
              href: "/work/rag-flag",
              more: "RAG & Flag",
            },
            {
              icon: Trophy,
              title: "Inter-Hall Games",
              text: "Halls compete in the Inter-Hall Games (IHG), and colleges in the Inter-College Games (ICG).",
            },
          ]}
        />
        <Callout tone="info" icon={HandHelping} title="Week by week" action={{ label: "Freshman guide", href: "/freshman-guide", variant: "outline" }}>
          The <Link href="/freshman-guide">freshman guide</Link> puts the signature events in order, week by week.
        </Callout>
      </Block>

      <Block id="applying" title="Applying" action={{ label: "OSA hostel options", href: OSA_OPTIONS }}>
        <Steps
          columns={3}
          items={[
            { title: "Check the windows", text: "Hostel and college applications run through OSA, not NUSSU. OSA publishes the application windows." },
            { title: "Apply through OSA", text: "OSA publishes the Joint Residential College Admission (JRCA) portal for colleges." },
            { title: "Appeal if you miss one", text: "OSA publishes the appeal routes for people who miss a window." },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
