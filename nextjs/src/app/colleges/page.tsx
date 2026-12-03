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
import { colleges } from "@/content/colleges";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  label: "Colleges",
  description: "The five NUS residential colleges on the NUSSU Council: CAPT, RC4, Tembusu, Ridge View and Acacia, and how a college differs from a hall.",
  path: "/colleges",
  eyebrow: "Freshman",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Colleges" }];

const faq: FaqEntry[] = [
  { q: "What is the difference between a hall and a college?", a: "Colleges have a compulsory academic programme. Halls have an optional one." },
  { q: "Are colleges part of NUSSU?", a: "Yes. CAPT, RC4, Tembusu and Ridge View are listed as associate bodies on the NUSSU About page, and NUSSU has confirmed Acacia College as the fifth." },
  { q: "Who handles applications?", a: "The NUS Office of Student Affairs (OSA), through the Joint Residential College Admission (JRCA) portal." },
];

const text = plainIntro;

export default function CollegesPage() {
  return (
    <Page laptop current="/freshman">
      <JsonLd
        data={[
          breadcrumbSchema(crumbs, "/colleges"),
          faqSchema(faq),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "NUS residential colleges",
            itemListElement: colleges.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${SITE_URL}/colleges/${c.slug}` })),
          },
        ]}
      />

      <PageIntro
        eyebrow="Freshman"
        title="NUS Colleges"
        lead="Five residential colleges sit on the NUSSU Council. A college mixes living with a compulsory academic programme."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href="#colleges" arrow>
              See the colleges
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
            The NUS Office of Student Affairs (OSA) lists residential colleges as one of four types of on-campus home, next to halls of residence, houses and
            student residences. Colleges have a compulsory meal plan and a compulsory academic programme, which is not required for exchange students. They also
            run hostel activities and have common and shared toilets. Only Ridge View has both single and double rooms.
          </p>
          <p>The NUSSU About page lists CAPT, RC4, Tembusu and Ridge View as associate bodies, and NUSSU has confirmed Acacia College as the fifth.</p>
        </Prose>
      </Section>

      <Section id="colleges" name="Colleges">
        <CardGrid columns={2}>
          {colleges.map((c) => (
            <EntityCard key={c.slug} href={`/colleges/${c.slug}`} title={c.name} text={text(c.intro)} tag="Residential college" mark={c.short} />
          ))}
        </CardGrid>
      </Section>

      <Section name="Colleges and halls" width="narrow">
        <Prose>
          <p>
            Halls keep the academic programme optional. If you want classes built into daily life, compare the colleges. If you want a hall&apos;s sports,
            performing arts and committee culture, read the <Link href="/halls">halls guide</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Applying" width="narrow">
        <Prose>
          <p>
            OSA runs college admissions through the Joint Residential College Admission (JRCA) portal, with appeal routes for people who miss the main window and
            bursaries and scholarships for college residents. Windows change each year, so use the OSA page for current dates.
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
          { label: "Houses", href: "/houses", text: "The four NUS Houses" },
          { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
          { label: "Open House", href: "/open-house", text: "Meet residents and ask your questions" },
          { label: "About NUSSU", href: "/about", text: "Who the associate bodies are" },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Apply through OSA"
        text="College applications run through the JRCA portal at the NUS Office of Student Affairs."
        primary={{ label: "OSA hostel options", href: OSA_OPTIONS }}
        secondary={{ label: "NUS halls", href: "/halls" }}
      />
    </Page>
  );
}
