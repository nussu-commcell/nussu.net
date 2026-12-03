import Link from "next/link";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  CardGrid,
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
import { clubs } from "@/content/clubs";
import { SITE_URL } from "@/lib/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Clubs" }];

const faq: FaqEntry[] = [
  { q: "What does CCA mean at NUS?", a: "Co-curricular activity: the student groups you join outside class." },
  {
    q: "How many clubs are there?",
    a: "More than 200 student organisations take part in Student Life Fair. NUSSU has 14 constituent clubs.",
  },
  { q: "Am I already in a club?", a: "Yes. Every full-time undergraduate belongs to the constituent club of their faculty." },
  { q: "Where do I sign up?", a: "On NUSync's club sign-up page." },
  {
    q: "Who speaks for my club at NUSSU?",
    a: "The club's President and up to three other management committee members sit on the NUSSU Council. Each club also elects Exco Representatives, who serve the undergraduates in their portfolio and link the club to the Executive Committee.",
  },
  { q: "How do I start a club?", a: "A University society needs approval from the NUS President." },
];

const faculty = clubs.filter((c) => c.kind === "faculty club");
const open = clubs.filter((c) => c.kind === "open club");

export function ClubsHub() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NUSSU constituent clubs",
    itemListElement: clubs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${SITE_URL}/clubs/${c.slug}` })),
  };
  return (
    <Page laptop current="/campus-life">
      <JsonLd data={[breadcrumbSchema(crumbs, "/clubs"), faqSchema(faq), schema]} />
      <PageIntro
        variant="article"
        eyebrow="Campus Life"
        title="NUS Clubs"
        lead="NUS has more than 200 student organisations. See how they fit together, which ones are NUSSU's own constituent clubs, and how to join one this week."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="CCAs" top="none">
        <Prose>
          <p>
            CCA stands for co-curricular activity. At NUS, CCAs are the student groups you join outside class: sports teams, performing
            arts, interest groups, societies, and cultural and religious groups. Sign-up runs on NUSync, the NUS platform for clubs and
            groups.
          </p>
          <p>The Office of Student Affairs groups the options into four categories.</p>
          <ul>
            <li>
              <strong>Sports.</strong> Teams and clubs for play and competition.
            </li>
            <li>
              <strong>Arts.</strong> Performing arts and creative groups.
            </li>
            <li>
              <strong>Interest groups and societies.</strong> From academic societies to hobbies.
            </li>
            <li>
              <strong>Cultures and religions.</strong> Groups built around culture and faith.
            </li>
          </ul>
          <p>
            NUSSU has 14 constituent clubs, 10 faculty clubs and 4 non-faculty clubs, and each is overseen by a management committee.
            Every full-time undergraduate belongs to the one for their faculty, so you are already a member of one of these clubs.
            The club&apos;s President and up to three other committee members serve as NUSSU Council Representatives, which is how your
            faculty&apos;s voice reaches the Union.
          </p>
        </Prose>
      </Section>

      <Section name="Faculty clubs">
        <Prose>
          <p>
            The first ten clubs match NUS faculties and schools. They run faculty events, orientation camps and welfare for their
            students. In the 2026 programme, Faculty Club Camps ran from 13 June to 6 July, and Orientation Week (Faculty) Camps from 16 to
            26 July. See the <Link href="/freshman-guide">freshman guide</Link>.
          </p>
        </Prose>
        <CardGrid columns={3}>
          {faculty.map((c) => (
            <EntityCard key={c.slug} href={`/clubs/${c.slug}`} title={c.name} text={`For ${c.serves}.`} mark={c.short} tag="Faculty club" />
          ))}
        </CardGrid>
      </Section>

      <Section name="Open clubs">
        <Prose>
          <p>
            Four constituent clubs are open to any student rather than tied to a faculty. Membership is optional, and the Students&apos;
            Political Association is open to Singapore citizens.
          </p>
        </Prose>
        <CardGrid columns={2}>
          {open.map((c) => (
            <EntityCard key={c.slug} href={`/clubs/${c.slug}`} title={c.name} text={`For ${c.serves}.`} mark={c.short} tag="Open club" />
          ))}
        </CardGrid>
      </Section>

      <Section name="Exco reps">
        <Prose>
          <p>
            Each faculty club and non-faculty club also takes part in electing the Exco Representatives who serve in NUSSU&apos;s Executive
            Committee. They represent the undergraduates in their portfolio and act as the link between their club and the Exco. Eight
            of them are elected by the NUSSU Council as the constitutional office holders. The elections run on each club&apos;s own pages
            in August and September. In 2026 the Students&apos; Sports Club, for example, opened nominations for its management committee and
            its NUSSU Exco Rep together, with separate forms and a Welcome Tea. See <Link href="/committees">Committees</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="How to join">
        <Prose>
          <ol>
            <li>Open NUSync&apos;s club sign-up page and pick a category.</li>
            <li>Choose two or three groups, then message them or visit their booth.</li>
            <li>Check the time commitment. Ask how many hours a week the group meets.</li>
            <li>Come to the Student Life Fair in August for the widest choice in one place.</li>
          </ol>
        </Prose>
      </Section>

      <Section name="Student Life Fair">
        <Prose>
          <p>
            Student Life Fair is NUSSU&apos;s annual fair for student organisations. More than 200 groups set up booths so new students can
            meet them, and the fair draws crowds of over 10,000 across its days. In 2026 it ran on 12 and 13 August at UTown, straight after
            RAG Day and just before Supernova. Read about it on the <Link href="/work/student-life-fair">Student Life Fair page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Starting a group">
        <Prose>
          <p>
            Not every student group is a constituent club. NUS also has University societies, formed by students and not constituent bodies
            of the Union. A new society needs approval from the NUS President.
          </p>
          <p>NUSSU supports student groups with funds and services.</p>
          <ul>
            <li>
              <strong>Council Funding.</strong> Up to $1,500 for student-led initiatives that benefit the NUS community.
            </li>
            <li>
              <strong>Space Credits.</strong> Eases the cost of booking venues in school compounds for approved activities of registered
              groups.
            </li>
            <li>
              <strong>Zoom Premium</strong> for key appointment holders of student groups.
            </li>
            <li>
              <strong>Adobe Creative Cloud</strong> semester licences for student leaders.
            </li>
          </ul>
          <p>
            Dates and rules change each year, so check the details on the <Link href="/about">About page</Link> and see{" "}
            <Link href="/funding">Funding</Link>. To work with NUSSU itself, see <Link href="/get-involved">Get involved</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Events", href: "/events", text: "RAG & Flag, Student Life Fair, Supernova and more" },
          { label: "Student Life Fair", href: "/work/student-life-fair", text: "Meet 200+ groups in one place" },
          { label: "Halls", href: "/halls", text: "The six halls of residence" },
          { label: "Get involved", href: "/get-involved", text: "Volunteer and join NUSSU committees" },
          { label: "Student support", href: "/student-support" },
          { label: "About NUSSU", href: "/about" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
