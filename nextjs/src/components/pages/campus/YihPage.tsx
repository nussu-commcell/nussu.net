import Link from "next/link";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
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
import { SITE_URL } from "@/lib/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Yusof Ishak House" }];

const faq: FaqEntry[] = [
  { q: "What is Yusof Ishak House?", a: "It is the NUS student centre at Kent Ridge. NUSSU, the NUS Students' Union, is based on Level 4." },
  { q: "When did YIH reopen?", a: "On 15 October 2025, after a three-year rejuvenation." },
  {
    q: "Where is NUSSU in YIH?",
    a: "On Level 4, with the NUSSU Club Room and the NUSSU Computer Lab named on the reopening programme.",
  },
  {
    q: "How do I contact NUSSU?",
    a: (
      <p>
        Use the role mailboxes on the <Link href="/about">About page</Link>, the feedback form in the footer, or follow @mynussu on Instagram.
      </p>
    ),
    text: "Use the role mailboxes on the About page, the feedback form in the footer, or follow @mynussu on Instagram.",
  },
];

export function YihPage() {
  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Yusof Ishak House",
    description: "The student centre of the National University of Singapore at Kent Ridge, home of the NUS Students' Union.",
    url: `${SITE_URL}/yusof-ishak-house`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "31 Lower Kent Ridge Road",
      addressLocality: "Singapore",
      postalCode: "119077",
      addressCountry: "SG",
    },
  };
  return (
    <Page laptop current="/campus-life">
      <JsonLd data={[breadcrumbSchema(crumbs, "/yusof-ishak-house"), faqSchema(faq), place]} />
      <PageIntro
        variant="article"
        eyebrow="Campus Life"
        title="Yusof Ishak House"
        lead="Yusof Ishak House, known as YIH, is the student hub of NUS at Kent Ridge and the home of the NUS Students' Union. Start here to find NUSSU, a club or a place to rehearse."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href="/yih-reopening" arrow>
              YIH reopening
            </Button>
            <Button href="/about" variant="outline">
              About NUSSU
            </Button>
          </>
        }
      />

      <Section top="none" width="content">
        <img
          src="/framer/e4AqMsAnK4ovrSR9fgdt9VMAM.png"
          alt="Yusof Ishak House at NUS Kent Ridge after its rejuvenation, a tiered cream building under trees"
          width={1894}
          height={2048}
          decoding="async"
          style={{ width: "100%", maxHeight: 640, objectFit: "cover", objectPosition: "50% 45%", borderRadius: 4, display: "block" }}
        />
      </Section>

      <Section name="At a glance">
        <InfoList
          columns={2}
          items={[
            { label: "Address", value: "31 Lower Kent Ridge Road, Singapore 119077" },
            { label: "NUSSU office", value: "Level 4" },
            { label: "Reopened", value: "15 October 2025, after a three-year rejuvenation" },
            { label: "Home of", value: "NUS Students' Union (NUSSU)" },
          ]}
        />
      </Section>

      <Section name="What it is">
        <Prose>
          <p>
            YIH is the building where student life at NUS is organised. NUS describes it as the epicentre of student life on campus, and
            NUSSU, the students&apos; union that represents every full-time undergraduate, is based here. The building has hosted
            generations of student leaders working on the issues of their time.
          </p>
          <p>
            If you are new, YIH is where you will find the people behind the events you see on campus. RAG &amp; Flag, Union Camp, Student
            Life Fair and Supernova are all planned by NUSSU members who work from here. See the full list on the{" "}
            <Link href="/events">Events page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Reopening">
        <Prose>
          <p>
            YIH officially reopened on 15 October 2025 after a three-year rejuvenation. Students used the day, from 11am to 6pm, to see
            the new spaces, try the facilities and meet NUSSU members. NUSSU President Stephen Chen said at the reopening that the
            foundation of the building has not changed, which reflects the foundation laid by past batches of student leaders.
          </p>
          <p>NUSSU marked the day with three things on Level 4.</p>
          <ul>
            <li>
              A history exhibit in the NUSSU Club Room, called &ldquo;Blueprints of the Union: The People, The Moments, Our Legacy&rdquo;. It
              traced NUSSU from its roots in student activism to its role today as the voice of all undergraduates.
            </li>
            <li>
              A Student Life Cell booth in the NUSSU Computer Lab, where members explained Union Camp, Open House Student Village, RAG &amp;
              Flag and Student Life Fair, and asked students what they want from future events.
            </li>
            <li>A Student Welfare Cell booth, with a quick trivia game and small prizes, about how NUSSU looks out for student wellbeing.</li>
          </ul>
          <p>
            Read more about the day on the <Link href="/yih-reopening">YIH Reopening page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Level 4">
        <Prose>
          <p>Level 4 is NUSSU&apos;s floor. Two rooms are named on the reopening programme.</p>
          <ul>
            <li>
              <strong>NUSSU Club Room.</strong> Where student groups set up booths and exhibits. The Students&apos; Political Association
              also showed its history here on the reopening day.
            </li>
            <li>
              <strong>NUSSU Computer Lab.</strong> Where the Student Life Cell and Student Welfare Cell met students.
            </li>
          </ul>
          <p>
            To speak to NUSSU about a problem, an idea or a project, Level 4 is the address. You can also write to the role mailboxes on
            the <Link href="/about">About page</Link> or use the feedback form in the footer of this site.
          </p>
        </Prose>
      </Section>

      <Section name="Spaces">
        <Prose>
          <p>NUS lists these features for the rejuvenated building.</p>
          <ul>
            <li>
              Four levels of naturally ventilated open space, including a roof terrace. The space has ceiling fans and lights that switch
              on when someone is present, and it works for one person, a small group or a large event.
            </li>
            <li>Multi-purpose rooms with an energy-efficient hybrid cooling system.</li>
            <li>Purpose-built music and dance studios.</li>
            <li>PitStop@YIH, a space where students can unwind through recreational activities.</li>
          </ul>
          <p>
            For a student, that means a place to rehearse, to hold a club meeting, to host a workshop and to rest between classes without
            needing a booked room.
          </p>
        </Prose>
      </Section>

      <Section name="Getting there">
        <Prose>
          <p>
            YIH is on the Kent Ridge campus at 31 Lower Kent Ridge Road, Singapore 119077. The <Link href="/campus-guide">Campus Guide</Link>{" "}
            covers the address, UTown, shuttle bus access and visitor rules. If you are visiting for a tour, read the{" "}
            <Link href="/campus-tour">campus tour page</Link> first: it lists the blackout dates and the visiting guidelines.
          </p>
        </Prose>
      </Section>

      <Section name="Clubs">
        <Prose>
          <p>
            YIH is where student groups gather. To find a group to join, see the <Link href="/clubs">Clubs page</Link>. Student Life Fair,
            which brings together more than 200 student organisations, takes place at UTown each August.
          </p>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "YIH reopening", href: "/yih-reopening", text: "The 15 October 2025 reopening day" },
          { label: "Clubs", href: "/clubs", text: "Find a group to join" },
          { label: "Campus guide", href: "/campus-guide", text: "Address, UTown and shuttle bus access" },
          { label: "Get involved", href: "/get-involved", text: "Work with NUSSU" },
          { label: "About NUSSU", href: "/about" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
