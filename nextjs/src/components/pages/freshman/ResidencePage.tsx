import Link from "next/link";
import { Bath, BedDouble, BookOpen, Compass, Flag, Snowflake, Sparkles, Trophy, Utensils } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, Channels, CrestMedia, FeatureGrid, GuidePage, PHOTOS, Split, Steps, channelValue, type Fact, type Feature } from "@/components/blocks";
import { crestPhoto, residenceLogo, residencePhotos } from "@/components/pages/media";
import { telegramChannel } from "@/content/telegram";
import { SITE_URL } from "@/lib/site";
import { OSA_OPTIONS, plainIntro, type Entity } from "@/content/halls";
import { halls } from "@/content/halls";
import { colleges } from "@/content/colleges";
import { houses } from "@/content/houses";
import { work } from "@/content/work";

const HALL_FEATURES: Fact[] = [
  { icon: Utensils, label: "Meal plan", value: "Compulsory" },
  { icon: BookOpen, label: "Academic programme", value: "Optional" },
  { icon: BedDouble, label: "Rooms", value: "Single and double" },
  { icon: Bath, label: "Toilets", value: "Common" },
];

const HOUSE_FEATURES: Fact[] = [
  { icon: Utensils, label: "Meal plan", value: "None" },
  { icon: BookOpen, label: "Academic programme", value: "Optional" },
  { icon: BedDouble, label: "Rooms", value: "Single" },
  { icon: Bath, label: "Toilets", value: "Common" },
  { icon: Snowflake, label: "Air-con", value: "Air-con and non air-con rooms" },
];

function collegeFeatures(e: Entity): Fact[] {
  const items: Fact[] = [
    { icon: Utensils, label: "Meal plan", value: "Compulsory" },
    { icon: BookOpen, label: "Academic programme", value: "Compulsory, not for exchange students" },
    { icon: Bath, label: "Toilets", value: "Common and shared" },
  ];
  if (e.slug === "rvrc") items.push({ icon: BedDouble, label: "Rooms", value: "Single and double" });
  return items;
}

/** One page for a hall, a House or a residential college, generated from the entity data. */
export function ResidencePage({ entity: e }: { entity: Entity }) {
  const isHall = e.hub === "halls";
  const isHouse = e.hub === "houses";
  const hubLabel = isHall ? "Halls" : isHouse ? "Houses" : "Colleges";
  const hubPath = `/${e.hub}`;
  const path = `${hubPath}/${e.slug}`;
  const siblings = (isHall ? halls : isHouse ? houses : colleges).filter((s) => e.related.includes(s.slug));
  const confirmed = e.slug === "acacia" || isHouse;
  const eventPages = e.events.map((s) => work.find((w) => w.slug === s)).filter((w) => !!w);
  const crumbs = [{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: hubLabel, href: hubPath }, { label: e.short }];
  const orientation = "In the 2026 orientation programme, the Hostels' Engagement Camps ran from 2 to 12 June and the Orientation Week (Hostels) Camps from 28 July to 2 August.";
  const games = isHall ? "Inter-Hall Games (IHG)" : "Inter-College Games (ICG)";
  const joinNote = isHouse ? "" : isHall ? "" : ", the JRCA portal, appeal routes and bursaries for college residents";
  const kindLabel = isHall ? "Hall of residence" : isHouse ? "House" : "Residential college";
  const unit = isHall ? "hall" : isHouse ? "House" : "college";
  const [heroPhoto, secondPhoto] = residencePhotos(e.slug);
  const logo = residenceLogo(e.name);
  const tg = telegramChannel(isHall ? "hall" : isHouse ? "house" : "college", e.slug);
  const site = e.links.find((l) => /website|site/i.test(l.label)) ?? e.links[0];

  const faq: FaqEntry[] = [
    { q: `What is ${e.short}?`, a: `${e.intro} ${e.facts[0].text}` },
    { q: `How do I apply to ${e.name}?`, a: `${e.join} Check the current window and steps on the OSA hostel options page.` },
    isHall
      ? { q: `Is the meal plan compulsory at ${e.short}?`, a: "OSA lists a compulsory meal plan for halls of residence, with an optional academic programme." }
      : isHouse
        ? { q: `Is there a meal plan at ${e.short}?`, a: "OSA lists no meal plan for Houses, and an optional academic programme." }
        : { q: `Is the academic programme compulsory at ${e.short}?`, a: "OSA lists a compulsory academic programme and meal plan for residential colleges. The academic programme is not required for exchange students." },
    {
      q: `Is ${e.short} part of NUSSU?`,
      a: confirmed
        ? `Yes. NUSSU has confirmed ${e.name} as an associate body, so it sits on the NUSSU Council.`
        : `${e.name} is listed as an associate body on the NUSSU About page, so it sits on the NUSSU Council.`,
    },
  ];

  const traditions: Feature[] = [
    ...(isHouse
      ? []
      : [{ icon: Trophy, title: games, text: `${isHall ? "Halls compete" : "Colleges compete"} in the ${games}.` }]),
    {
      icon: Flag,
      title: "RAG & Flag",
      text: "Hostels join NUSSU RAG & Flag, collecting donations on Flag Day (1 August in 2026) and performing on RAG Day (8 August 2026, UTown).",
      href: "/work/rag-flag",
      more: "RAG & Flag",
    },
    ...(e.flagship.length > 0
      ? [
          {
            icon: Sparkles,
            title: `From ${e.short}`,
            text: (
              <ul>
                {e.flagship.map((f) => (
                  <li key={f.text}>{f.text}</li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    {
      icon: Compass,
      title: "Orientation",
      text: `${orientation} Dates move each year, so check the NUS FOP page. The full run of camps is in the freshman guide.`,
      href: "/freshman-guide",
      more: "Freshman guide",
    },
  ];

  return (
    <GuidePage
      path={path}
      current="/freshman"
      crumbs={crumbs}
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: e.name,
          alternateName: e.short,
          url: `${SITE_URL}${path}`,
          sameAs: e.links.map((l) => l.url),
          parentOrganization: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL },
        },
      ]}
      hero={{
        eyebrow: kindLabel,
        title: e.name,
        lead: e.intro,
        chips: [{ label: kindLabel, tone: "orange" }, e.short, "NUSSU Council"],
        actions: tg
          ? [tg, site ? { label: site.label, href: site.url, variant: "outline" as const } : { label: "OSA hostel options", href: OSA_OPTIONS, variant: "outline" as const }]
          : [
              { label: "OSA hostel options", href: OSA_OPTIONS },
              ...(site ? [{ label: site.label, href: site.url }] : [{ label: `All ${hubLabel.toLowerCase()}`, href: hubPath }]),
            ],
        image: heroPhoto,
        media: !heroPhoto && logo ? <CrestMedia logo={logo} /> : undefined,
        logo: heroPhoto ? logo : undefined,
      }}
      facts={isHall ? HALL_FEATURES : isHouse ? HOUSE_FEATURES : collegeFeatures(e)}
      faq={faq}
      sources={e.sources.map((u) => ({ label: u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: u }))}
      related={[
        ...siblings.map((s) => ({ label: s.name, href: `/${s.hub}/${s.slug}`, text: plainIntro(s.intro), image: residencePhotos(s.slug)[0] ?? crestPhoto(residenceLogo(s.name)) })),
        { label: `All ${hubLabel.toLowerCase()}`, href: hubPath, text: isHall ? "The six halls compared" : isHouse ? "The four Houses compared" : "The five colleges compared" },
        ...(isHall ? [] : [{ label: "Halls", href: "/halls", text: isHouse ? "The six halls of residence" : "How a hall differs from a college" }]),
        ...(isHouse ? [{ label: "Colleges", href: "/colleges", text: "The five residential colleges" }] : []),
        ...eventPages.map((w) => ({ label: "RAG & Flag", href: `/work/${w.slug}`, text: "The charity event halls and colleges take part in" })),
        { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
        { label: "About NUSSU", href: "/about", text: "Who NUSSU is" },
      ]}
      cta={{
        title: "Apply through OSA",
        text: "Hostel applications run through the NUS Office of Student Affairs.",
        primary: { label: "OSA hostel options", href: OSA_OPTIONS },
        secondary: { label: `All ${hubLabel.toLowerCase()}`, href: hubPath },
        image: isHouse ? PHOTOS.utownDusk : PHOTOS.campusSign,
      }}
    >
      <Block id="overview">
        <Split image={secondPhoto} title="Overview" points={e.facts.map((f) => f.text)}>
          <p>
            {e.name} is one of the {isHall ? "six halls of residence" : isHouse ? "four Houses" : "five residential colleges"} that sit on the NUSSU
            Council. If you are searching for {e.keyword.primary}, this page gathers what NUS and the {unit} publish in one place.
          </p>
        </Split>
      </Block>

      <Block id="traditions" title="Traditions" tone="tint">
        <FeatureGrid columns={traditions.length === 4 ? 2 : 3} items={traditions} />
      </Block>

      <Block id="applying" title="Applying">
        <Steps
          items={[
            { title: "Apply through OSA", text: e.join },
            {
              title: "Check current dates",
              text: `OSA publishes the application windows${joinNote}, so use its page for current dates.`,
            },
            {
              title: "Visit at Open House",
              text: (
                <>
                  The <Link href="/open-house">Open House</Link> page covers what to ask and how to visit.
                </>
              ),
            },
          ]}
        />
        <Callout tone="info" title="NUSSU does not run hostel applications." action={{ label: "OSA hostel options", href: OSA_OPTIONS }}>
          The NUS Office of Student Affairs runs them. Its hostel options page has the current window and steps.
        </Callout>
      </Block>

      {e.links.length > 0 && (
        <Block id="links" title="Links" tone="tint">
          <Channels items={e.links.map((l) => ({ label: l.label, value: channelValue(l.url), href: l.url }))} />
        </Block>
      )}
    </GuidePage>
  );
}
