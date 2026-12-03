import Link from "next/link";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
  CtaBand,
  FaqList,
  InfoList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
  type FaqEntry,
  type InfoItem,
} from "@/components/ds";
import { SITE_URL } from "@/lib/site";
import { OSA_OPTIONS, plainIntro, type Entity } from "@/content/halls";
import { halls } from "@/content/halls";
import { colleges } from "@/content/colleges";
import { houses } from "@/content/houses";
import { work } from "@/content/work";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const host = (u: string) => (u.startsWith("mailto:") ? u.slice(7) : new URL(u).hostname.replace(/^www\./, ""));

const HALL_FEATURES: InfoItem[] = [
  { label: "Meal plan", value: "Compulsory" },
  { label: "Academic programme", value: "Optional" },
  { label: "Rooms", value: "Single and double" },
  { label: "Toilets", value: "Common" },
];

const HOUSE_FEATURES: InfoItem[] = [
  { label: "Meal plan", value: "None" },
  { label: "Academic programme", value: "Optional" },
  { label: "Rooms", value: "Single" },
  { label: "Toilets", value: "Common" },
  { label: "Air-con", value: "Air-con and non air-con rooms" },
];

function collegeFeatures(e: Entity): InfoItem[] {
  const items: InfoItem[] = [
    { label: "Meal plan", value: "Compulsory" },
    { label: "Academic programme", value: "Compulsory, not for exchange students" },
    { label: "Toilets", value: "Common and shared" },
  ];
  if (e.slug === "rvrc") items.push({ label: "Rooms", value: "Single and double" });
  return items;
}

/** One page for a hall or a residential college, generated from the entity data. */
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

  const intro = e.intro;
  return (
    <Page laptop current="/freshman">
      <JsonLd
        data={[
          breadcrumbSchema(crumbs, path),
          faqSchema(faq),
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
      />

      <PageIntro variant="article" eyebrow={isHall ? "Hall of residence" : isHouse ? "House" : "Residential college"} title={e.name} lead={intro} breadcrumbs={<Breadcrumbs items={crumbs} />} />

      <Section name="Overview" width="narrow">
        <Prose>
          <p>
            {e.name} is one of the {isHall ? "six halls of residence" : isHouse ? "four Houses" : "five residential colleges"} that sit on the NUSSU
            Council. If you are searching for {e.keyword.primary}, this page gathers what NUS and the {isHall ? "hall" : isHouse ? "House" : "college"}{" "}
            publish in one place.
          </p>
          <ul>
            {e.facts.map((f) => (
              <li key={f.text}>{f.text}</li>
            ))}
          </ul>
        </Prose>
      </Section>

      <Section name={isHall ? "Hall features" : isHouse ? "House features" : "College features"}>
        <InfoList items={isHall ? HALL_FEATURES : isHouse ? HOUSE_FEATURES : collegeFeatures(e)} columns={isHall ? 4 : 3} />
      </Section>

      <Section name="Traditions" width="narrow">
        <Prose>
          <p>
            {isHouse ? "Hostels join" : `${isHall ? "Halls compete" : "Colleges compete"} in the ${games}. Hostels also join`} NUSSU RAG &amp; Flag, collecting
            donations on Flag Day (1 August in 2026) and performing on RAG Day (8 August 2026, UTown).
          </p>
          {e.flagship.length > 0 && (
            <>
              <h3>From {e.short}</h3>
              <ul>
                {e.flagship.map((f) => (
                  <li key={f.text}>{f.text}</li>
                ))}
              </ul>
            </>
          )}
          <h3>Orientation</h3>
          <p>{orientation} Dates move each year, so check the NUS FOP page. The full run of camps is in the <Link href="/freshman-guide">freshman guide</Link>.</p>
        </Prose>
      </Section>

      <Section name="Applying" width="narrow">
        <Prose>
          <p>
            {e.join} OSA publishes the application windows{joinNote}, so use its page
            for current dates. NUSSU does not run hostel applications.
          </p>
        </Prose>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, width: "100%" }}>
          <Button href={OSA_OPTIONS} arrow>
            OSA hostel options
          </Button>
          <Button href="/open-house" variant="outline">
            Visit at Open House
          </Button>
        </div>
      </Section>

      {e.links.length > 0 && (
        <Section name="Links">
          <InfoList
            columns={Math.min(e.links.length, 3) as 2 | 3}
            items={e.links.map((l) => ({
              label: l.label,
              value: (
                <a href={l.url} {...ext}>
                  {host(l.url)}
                </a>
              ),
            }))}
          />
        </Section>
      )}

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <Section name="Sources" width="narrow">
        <Prose>
          <ul>
            {e.sources.map((s) => (
              <li key={s}>
                <a href={s} {...ext}>
                  {s.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              </li>
            ))}
          </ul>
          <p>Last checked 3 December 2026.{confirmed ? " NUSSU Communications confirmed the associate body status on 3 December 2026." : ""}</p>
        </Prose>
      </Section>

      <RelatedLinks
        links={[
          ...siblings.map((s) => ({ label: s.name, href: `/${s.hub}/${s.slug}`, text: plainIntro(s.intro) })),
          { label: `All ${hubLabel.toLowerCase()}`, href: hubPath, text: isHall ? "The six halls compared" : isHouse ? "The four Houses compared" : "The five colleges compared" },
          ...(isHall ? [] : [{ label: "Halls", href: "/halls", text: isHouse ? "The six halls of residence" : "How a hall differs from a college" }]),
          ...(isHouse ? [{ label: "Colleges", href: "/colleges", text: "The five residential colleges" }] : []),
          ...eventPages.map((w) => ({ label: "RAG & Flag", href: `/work/${w.slug}`, text: "The charity event halls and colleges take part in" })),
          { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
          { label: "About NUSSU", href: "/about", text: "Who NUSSU is" },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Apply through OSA"
        text="Hostel applications run through the NUS Office of Student Affairs."
        primary={{ label: "OSA hostel options", href: OSA_OPTIONS }}
        secondary={{ label: `All ${hubLabel.toLowerCase()}`, href: hubPath }}
      />
    </Page>
  );
}
