import Link from "next/link";
import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
  CardGrid,
  CtaBand,
  EntityCard,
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
} from "@/components/ds";
import { pageMeta } from "@/components/pages/freshman/meta";
import { OSA_OPTIONS, plainIntro } from "@/content/halls";
import { houses } from "@/content/houses";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  label: "NUS Houses",
  description: "The four NUS Houses, Helix, LightHouse, Pioneer and Valour: how a House differs from a hall and a college, and how to apply.",
  path: "/houses",
  eyebrow: "Freshman",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Houses" }];

const faq: FaqEntry[] = [
  { q: "How many Houses does NUS have?", a: "Four: Helix, LightHouse, Pioneer and Valour." },
  { q: "Are Houses part of NUSSU?", a: "Yes. NUSSU has confirmed the four Houses as associate bodies, like the six halls and the five residential colleges." },
  { q: "Is there a meal plan?", a: "OSA lists no meal plan for Houses. Halls and colleges have a compulsory meal plan." },
  { q: "Who handles applications?", a: "The NUS Office of Student Affairs (OSA), not NUSSU." },
];

const pages = [
  { name: "Helix", text: "New, with the tagline 'DNA that binds' and residents who help shape the House." },
  { name: "LightHouse", text: "A home where connections thrive. Its freshmen camp ran from 31 July to 2 August 2026." },
  { name: "Pioneer", text: "Pastoral care and a Peer Mentorship Programme for freshmen." },
  { name: "Valour", text: "Beside the University Sports Centre, with a performance lab and a recovery lounge." },
];

export default function HousesPage() {
  return (
    <Page laptop current="/freshman">
      <JsonLd
        data={[
          breadcrumbSchema(crumbs, "/houses"),
          faqSchema(faq),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "NUS Houses",
            itemListElement: houses.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: `${SITE_URL}/houses/${h.slug}` })),
          },
        ]}
      />

      <PageIntro
        eyebrow="Freshman"
        title="NUS Houses"
        lead="NUS has four Houses: Helix, LightHouse, Pioneer and Valour. A House is a smaller home with single rooms and no meal plan."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href="#houses" arrow>
              See the Houses
            </Button>
            <Button href="/halls" variant="outline">
              NUS halls
            </Button>
          </>
        }
      />

      <Section name="Overview" width="narrow">
        <Prose>
          <p>
            The NUS Office of Student Affairs (OSA) lists four types of on-campus home: halls of residence, Houses, residential colleges and student
            residences. For Houses, OSA lists no meal plan, an optional academic programme, hostel activities, single rooms, common toilets and a mix of air-con
            and non air-con rooms.
          </p>
          <p>NUSSU has confirmed all four Houses as associate bodies, so they sit on the NUSSU Council with the six halls and five colleges.</p>
        </Prose>
      </Section>

      <Section id="houses" name="Houses">
        <CardGrid columns={2}>
          {houses.map((h, i) => (
            <EntityCard key={h.slug} href={`/houses/${h.slug}`} title={h.name} text={`${plainIntro(h.intro)} ${pages[i].text}`} tag="House" mark={h.short} />
          ))}
        </CardGrid>
      </Section>

      <Section name="At a glance">
        <InfoList
          columns={3}
          items={[
            { label: "Meal plan", value: "None" },
            { label: "Academic programme", value: "Optional" },
            { label: "Rooms", value: "Single" },
          ]}
        />
      </Section>

      <Section name="Choosing" width="narrow">
        <Prose>
          <p>
            Houses suit students who want a single room and no compulsory meal plan. Compare them with <Link href="/halls">halls</Link> (compulsory meal plan,
            optional academic programme, single and double rooms) and <Link href="/colleges">colleges</Link> (compulsory academic programme).
          </p>
        </Prose>
      </Section>

      <Section name="Applying" width="narrow">
        <Prose>
          <p>
            OSA runs hostel applications and publishes the windows, so use its page for current dates. Visit during <Link href="/open-house">Open House</Link> and
            ask residents what a normal week looks like.
          </p>
        </Prose>
        <Button href={OSA_OPTIONS} arrow>
          OSA hostel options
        </Button>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Halls", href: "/halls", text: "The six halls of residence" },
          { label: "Colleges", href: "/colleges", text: "The five residential colleges" },
          { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
          { label: "Open House", href: "/open-house", text: "Meet residents and ask your questions" },
          { label: "About NUSSU", href: "/about", text: "Who the associate bodies are" },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Apply through OSA"
        text="Hostel applications run through the NUS Office of Student Affairs."
        primary={{ label: "OSA hostel options", href: OSA_OPTIONS }}
        secondary={{ label: "NUS halls", href: "/halls" }}
      />
    </Page>
  );
}
