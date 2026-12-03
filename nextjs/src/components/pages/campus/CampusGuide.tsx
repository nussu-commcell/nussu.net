import Link from "next/link";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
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

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Campus Guide" }];

const faq: FaqEntry[] = [
  { q: "Where is YIH?", a: "On the Kent Ridge campus at 31 Lower Kent Ridge Road. NUSSU is on Level 4." },
  { q: "Can I walk in as a visitor?", a: "Visitors need a licensed student tour guide. See the Campus Tour page." },
  { q: "Is the Tourist Taskforce a paid role?", a: "Yes. NUSSU hires Student Associates for its Tourist Taskforce as a paid role." },
  {
    q: "Who can use the shuttle bus in August?",
    a: "From 3 to 21 August 2026, Internal Shuttle Bus access on weekdays from 8am to 2pm is restricted to NUS students, staff and authorised persons.",
  },
];

export function CampusGuide() {
  return (
    <Page laptop current="/campus-life">
      <JsonLd data={[breadcrumbSchema(crumbs, "/campus-guide"), faqSchema(faq)]} />
      <PageIntro
        variant="article"
        eyebrow="Campus Life"
        title="NUS Campus Guide"
        lead="NUS Kent Ridge is big. Find the places that NUSSU events and student life use, and the rules that apply to visitors."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="Address" top="none">
        <InfoList
          columns={2}
          items={[
            { label: "NUSSU", value: "Yusof Ishak House, Level 4, 31 Lower Kent Ridge Road, Singapore 119077" },
            { label: "Visitor centre", value: "nussu.visitorcentre@u.nus.edu" },
          ]}
        />
        <Prose>
          <p>
            Since the reopening on 15 October 2025, the old NUSSU Computer Lab is the NUSSU Student Lounge, open to all students from 9am to 6pm. See the{" "}
            <Link href="/yusof-ishak-house">Yusof Ishak House guide</Link> for what is inside the building.
          </p>
        </Prose>
      </Section>

      <Section name="UTown">
        <Prose>
          <p>
            University Town (UTown) hosts the big events: RAG Day at UTown Town Green, Student Life Fair, Supernova at UTown Green and the
            Open House. See them all on the <Link href="/events">Events page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Shuttle bus">
        <Prose>
          <p>
            Internal Shuttle Bus (ISB) access is restricted to NUS students, staff and authorised persons on weekdays from 8am to 2pm in two
            periods in 2026: 3 to 21 August and 28 September to 9 October. UTown food courts, including Fine Food and Flavours, are
            restricted to the same people on weekdays from 11am to 2pm in those periods. Passes may be checked.
          </p>
          <p>
            This notice comes from the NUS Visitor Centre. Read it in full on the <Link href="/campus-tour">Campus Tour page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Libraries">
        <Prose>
          <p>
            NUS has eight libraries, six of them at Kent Ridge. NUS Libraries sets the opening hours, so check its pages before you go.
            Study and exam tips are on the <Link href="/resources">Resources page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Visitors">
        <Prose>
          <p>
            Visitors may only tour the campus with a licensed student tour guide, either a Student Ambassador or a Student Docent. In 2026
            student-led tours were unavailable on 6 to 8 August and 12 to 14 August. Read the full notice, guidelines and downloads on the{" "}
            <Link href="/campus-tour">Campus Tour page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Tourist Taskforce">
        <Prose>
          <p>
            NUSSU runs a Tourist Taskforce of Student Associates, a paid role for current undergraduates at $20 an hour. In January 2025, 40 Student Associates were deployed for 1,082 hours, and 52 were recruited. They manage crowd flow at busy food courts, bus stops
            and shuttle buses, check passes at restricted areas and talk to private tour groups about campus policies. NUSSU hired again in June and July 2025. In 2026, the visitor rules apply in Semester 1 Weeks 1 to 2 and 7 to 8. See <Link href="/get-involved">Get involved</Link> for other ways to join the team.
          </p>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "NUSSU on Level 4" },
          { label: "Campus tour", href: "/campus-tour", text: "Visitor rules and blackout dates" },
          { label: "Events", href: "/events", text: "What happens at UTown" },
          { label: "Freshman", href: "/freshman" },
          { label: "Clubs", href: "/clubs" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
