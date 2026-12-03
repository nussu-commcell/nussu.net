import Link from "next/link";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  CardGrid,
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
import { workBySlug } from "@/content/work";
import { SITE_URL } from "@/lib/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Events" }];

const faq: FaqEntry[] = [
  { q: "Where are events announced?", a: "On @mynussu, @nusstudentlife and @nussuwelfare on Instagram, and on Telegram at t.me/nushappenings." },
  { q: "When is RAG Day?", a: "RAG Day 2026 was on 8 August at UTown Town Green." },
  { q: "When is the Student Life Fair?", a: "The 2026 fair ran on 12 and 13 August at UTown." },
  { q: "Who runs Supernova?", a: "NUSSU and the Cultural Activities Club organise it, co-presented by the Office of Student Affairs and University Campus Infrastructure." },
];

type Signature = { slug: string; title: string; tag: string; text: string; position?: string };
const signature: Signature[] = [
  {
    slug: "rag-flag",
    title: "RAG & Flag",
    tag: "RAG Day, 8 August 2026",
    text: "The annual charity drive for the Community Chest: Flag fundraising across Singapore, then RAG Day performances at UTown.",
  },
  {
    slug: "student-life-fair",
    title: "Student Life Fair",
    tag: "12 and 13 August 2026",
    text: "More than 200 student organisations set up booths so new students can find their group.",
  },
  {
    slug: "supernova",
    title: "Supernova",
    tag: "14 August 2026",
    text: "An outdoor music and dance concert at UTown Green with student performers.",
  },
  {
    slug: "union-camp",
    title: "Union Camp",
    tag: "11 to 13 July 2026",
    text: "One of the largest inter-faculty camps at NUS, built to help freshmen make friends across faculties.",
  },
];

const welfare: Signature[] = [
  { slug: "exam-welfare-pack", title: "Exam Welfare Pack", tag: "Welfare", text: "Handed to the 10 major faculties for onward distribution to students." },
  { slug: "freshman-welfare-gift", title: "Freshman Welfare Gift", tag: "Welfare", text: "A free T-shirt for incoming freshmen. Show your NUS admin card to claim it." },
];

const card = (s: Signature) => {
  const w = workBySlug(s.slug)!;
  return (
    <EntityCard
      key={s.slug}
      href={`/work/${s.slug}`}
      title={s.title}
      text={s.text}
      tag={s.tag}
      image={{ src: w.cover.src, alt: `${s.title} at NUS`, position: "center" }}
    />
  );
};

const org = { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL };
const event = (name: string, startDate: string, endDate: string | undefined, place: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name,
  startDate,
  ...(endDate ? { endDate } : {}),
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: place, address: { "@type": "PostalAddress", addressLocality: "Singapore", addressCountry: "SG" } },
  organizer: org,
  url,
});

export function EventsHub() {
  const schema = [
    event("NUSSU Union Camp 2026", "2026-07-11", "2026-07-13", "Across NUS campus", `${SITE_URL}/work/union-camp`),
    event("NUSSU RAG Day 2026", "2026-08-08", undefined, "UTown Town Green, NUS", `${SITE_URL}/work/rag-flag`),
    event("NUSSU Student Life Fair 2026", "2026-08-12", "2026-08-13", "UTown, NUS", `${SITE_URL}/work/student-life-fair`),
    event("Supernova: Rising Star 2026", "2026-08-14", undefined, "UTown Green, NUS", `${SITE_URL}/work/supernova`),
    event("NUS Open House 2026", "2026-03-07", undefined, "University Town, NUS", `${SITE_URL}/events`),
    event("OVERDRIVE 2027", "2027-03-22", "2027-03-23", "Central Library Forum, NUS", `${SITE_URL}/clubs/cultural-activities`),
  ];
  return (
    <Page laptop current="/campus-life">
      <JsonLd data={[breadcrumbSchema(crumbs, "/events"), faqSchema(faq), ...schema]} />
      <PageIntro
        variant="article"
        eyebrow="Campus Life"
        title="NUSSU Events"
        lead="NUSSU organises the biggest student events at NUS. See them with the 2026 dates we have, plus the events run by constituent clubs and halls."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="Signature" top="none">
        <CardGrid columns={2}>{signature.map(card)}</CardGrid>
      </Section>

      <Section name="2026 dates">
        <InfoList
          columns={2}
          items={[
            { label: "Open House Student Village", value: "7 March 2026, University Town" },
            { label: "Flag", value: "25 July (faculties) and 1 August (hostels), across Singapore" },
            { label: "RAG Day", value: "8 August 2026, UTown Town Green" },
            { label: "Student Life Fair", value: "12 and 13 August 2026, UTown" },
            { label: "Supernova", value: "14 August 2026, UTown Green" },
            { label: "Union Camp", value: "11 to 13 July 2026, across campus, the same dates as 2025" },
            { label: "Back to School", value: "2 September 2026, 11am to 4pm, Town Plaza, UTown, run by NUSSU Welfare Projects" },
            { label: "SPARKFEST", value: "2 September 2026, 10:30am to 6pm, Town Plaza, UTown, run by BizCom" },
            { label: "HallowNUS", value: "30 October 2026, 5pm to 9pm, Town Plaza, the first campus-wide Halloween at NUS" },
          ]}
        />
      </Section>

      <Section name="Year by year" width="narrow">
        <Prose>
          <p>The dates NUSSU has announced for its biggest events in recent years.</p>
          <ul>
            <li>
              Union Camp: Camp Elementa ran from 12 to 15 July 2024 over four days and two nights, and Camp Fortuna from 11 to 13 July 2025 over three days
              and two nights. Fees were $60 with accommodation and $55 without in both years. The 2025 sign-ups closed on 12 June, five days early, because
              of demand.
            </li>
            <li>Student Life Fair: 11 and 12 August 2022, 17 and 18 August 2023, 14 to 16 August 2024, 13 and 14 August 2025 and 12 and 13 August 2026.</li>
            <li>
              Supernova at UTown Green: 16 August 2024, 15 August 2025 and 14 August 2026. Groups audition for the stage, and 15 finalists performed in
              both 2025 and 2026.
            </li>
            <li>Valentine&apos;s Day by Special Projects: 11 February 2025. Movie Under the Stars: 4 April 2025.</li>
          </ul>
        </Prose>
      </Section>

      <Section name="Coming up" width="narrow">
        <Prose>
          <p>
            OVERDRIVE 2027, the <Link href="/clubs/cultural-activities">Cultural Activities Club</Link>&apos;s annual day-to-night arts carnival,
            is on 22 and 23 March 2027 at the Central Library Forum under the theme Intertidal. The 2026 edition ran on 11 March 2026.
          </p>
        </Prose>
      </Section>

      <Section name="Charity totals" width="narrow">
        <Prose>
          <p>RAG &amp; Flag has raised more every year since 2024. These are the totals as NUS News published them. The 2026 total qualified for the SG Gives Matching Grant.</p>
          <ul>
            <li>2026: more than S$330,000, with close to 2,400 flaggers and more than 2,000 performers.</li>
            <li>2025: close to S$260,000, with more than 1,500 flaggers and 2,000 performers.</li>
            <li>2024: more than S$212,000, with about 1,300 flaggers and 1,400 performers.</li>
            <li>2022: close to S$230,000, when the event returned in person after three years.</li>
          </ul>
          <p>
            Over 17 years, RAG &amp; Flag has raised over S$5.2 million. See <Link href="/work/rag-flag">RAG &amp; Flag</Link> for the beneficiaries and sources.
          </p>
        </Prose>
      </Section>

      <Section name="Welfare">
        <CardGrid columns={2}>{welfare.map(card)}</CardGrid>
        <Prose>
          <p>
            NUSSU Student Welfare also runs workshops and treasure hunts through the semester. See <Link href="/welfare">Welfare</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Clubs and halls">
        <Prose>
          <p>Constituent clubs and halls run events of their own.</p>
          <ul>
            <li>
              Inter-Faculty Games, organised by the <Link href="/clubs/sports">Students&apos; Sports Club</Link>.
            </li>
            <li>
              OVERDRIVE at the NUS Arts Festival, led by the <Link href="/clubs/cultural-activities">Cultural Activities Club</Link>.
            </li>
            <li>
              CDE Day, from the <Link href="/clubs/design-and-engineering">CDE Club</Link>.
            </li>
            <li>
              Kent Ridge Ministerial Forum, from the <Link href="/clubs/political-association">Students&apos; Political Association</Link>.
            </li>
            <li>
              Inter-Hall Games, run by the six <Link href="/halls">halls</Link>.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section name="Earlier years" width="narrow">
        <Prose>
          <p>
            In 2024, the Student Life Fair ran on 14, 15 and 16 August with 200 or more CCAs, RAG Day was on 10 August and Supernova on 16 August, from 6:15pm to
            10:30pm. NUSSU gave out more than 15,000 exam welfare packs and coordinated 81 freshmen orientation camps in the 47th term.
          </p>
        </Prose>
      </Section>

      <Section name="Archive">
        <Prose>
          <p>
            Year by year, with every weekly issue: <Link href="/events/2026">NUS Events 2026</Link>, <Link href="/events/2025">NUS Events 2025</Link>{" "}
            and <Link href="/events/2024">NUS Events 2024</Link>. The full list of issues is on the <Link href="/blog">blog</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Updates">
        <Prose>
          <p>
            NUSSU&apos;s Instagram accounts (@mynussu, @nusstudentlife and @nussuwelfare) and the Telegram channel t.me/nushappenings carry
            weekly updates. The <Link href="/blog">blog</Link> keeps every weekly post.
          </p>
        </Prose>
      </Section>

      <Section name="Past">
        <Prose>
          <p>
            Yusof Ishak House reopened on 15 October 2025 after a three-year rejuvenation. See the{" "}
            <Link href="/yih-reopening">YIH Reopening page</Link> and the <Link href="/yusof-ishak-house">Yusof Ishak House guide</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Clubs", href: "/clubs", text: "The 14 constituent clubs and how to join a CCA" },
          { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "Where NUSSU plans these events" },
          { label: "Freshman", href: "/freshman", text: "Camps, orientation and the 2026 programme" },
          { label: "Welfare", href: "/welfare" },
          { label: "About NUSSU", href: "/about" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
