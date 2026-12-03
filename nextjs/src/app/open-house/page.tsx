import Link from "next/link";
import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
  CtaBand,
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

export const metadata: Metadata = pageMeta({
  label: "Open House",
  description: "NUS Open House at University Town: what to see, the NUSSU Open House Student Village, and the questions to ask current students.",
  path: "/open-house",
  eyebrow: "Freshman",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Open House" }];
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const OPEN_HOUSE = "https://nus.edu.sg/openhouse/home";

const faq: FaqEntry[] = [
  { q: "When is NUS Open House?", a: "In 2026 the campus day was Saturday 7 March at University Town, from 9am to 6pm. Check the NUS Open House page for the next date." },
  { q: "Who runs the Open House Student Village?", a: "NUSSU, the NUS Students' Union." },
  {
    q: "Can I visit NUS on another day?",
    a: "Yes, through a student-led tour. See the campus tour page for the booking links and blackout dates.",
  },
];

export default function OpenHousePage() {
  return (
    <Page laptop current="/freshman">
      <JsonLd data={[breadcrumbSchema(crumbs, "/open-house"), faqSchema(faq)]} />

      <PageIntro
        eyebrow="Freshman"
        title="NUS Open House"
        lead="The day prospective students and families see what studying at NUS is like. NUSSU runs the Student Village, where current students answer your questions."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href={OPEN_HOUSE} arrow>
              NUS Open House page
            </Button>
            <Button href="/freshman-guide" variant="outline">
              Freshman guide
            </Button>
          </>
        }
      />

      <Section name="Overview" width="narrow">
        <Prose>
          <p>
            Open House is one of the largest events at NUS each year. It gives future students a chance to hear faculty talks, attend special classes, join campus
            tours and meet student groups before they choose a course.
          </p>
          <p>
            The useful questions are the plain ones: what a normal week is like, where people live, which clubs are good and what a first-year does. The Student
            Village exists to answer those.
          </p>
        </Prose>
      </Section>

      <Section name="2026 edition" width="narrow">
        <Prose>
          <p>
            The 2026 edition, called NUS120 Open House, took place on Saturday 7 March 2026 at University Town (UTown) on the Kent Ridge campus, from 9am to 6pm.
            NUS described the day as running from the future of learning to the pulse of student life, with talks, special classes and campus tours.
          </p>
          <p>
            NUS Residential Life also listed an Open House session on Monday 2 March 2026 at 2pm for people interested in living on campus. Dates and registration
            for the next edition are on the{" "}
            <a href={OPEN_HOUSE} {...ext}>
              NUS Open House page
            </a>
            .
          </p>
        </Prose>
      </Section>

      <Section name="Student Village" width="narrow">
        <Prose>
          <p>
            The NUSSU Open House Student Village is a cosy set of booths run by current students. On 7 March 2026, NUSSU welcomed prospective freshmen and their
            families to explore life at NUS, with:
          </p>
          <ul>
            <li>Club showcases from student groups.</li>
            <li>A welfare pack for visitors.</li>
            <li>Current NUSSU members to answer questions about student life.</li>
          </ul>
          <p>You do not need to prepare. Walk in, ask your questions and take the welfare pack.</p>
        </Prose>
      </Section>

      <Section name="What to ask" width="narrow">
        <Prose>
          <p>Bring these to the Student Village, to the hall booths and to your faculty talks.</p>
          <h3>Campus life</h3>
          <ul>
            <li>What does a normal week look like in your course?</li>
            <li>How much time do your CCAs take?</li>
            <li>How did you make friends in the first month?</li>
          </ul>
          <h3>Living on campus</h3>
          <ul>
            <li>Which hall or college did you choose, and why?</li>
            <li>What is the meal plan like?</li>
            <li>How hard was it to get a room? See the <Link href="/halls">halls guide</Link> and the <Link href="/colleges">colleges guide</Link>.</li>
          </ul>
          <h3>Clubs</h3>
          <ul>
            <li>How do I join, and can I try before I commit?</li>
            <li>Which faculty club does what? See the <Link href="/clubs">clubs guide</Link>.</li>
          </ul>
          <h3>Support</h3>
          <ul>
            <li>What funds exist for students? See <Link href="/student-support">student support</Link>.</li>
            <li>Who do I speak to if I struggle?</li>
          </ul>
        </Prose>
      </Section>

      <Section name="Visiting" width="narrow">
        <Prose>
          <ol>
            <li>
              Register on the{" "}
              <a href={OPEN_HOUSE} {...ext}>
                NUS Open House page
              </a>
              .
            </li>
            <li>Arrive early. UTown is the main venue.</li>
            <li>Walk one faculty talk, one campus tour and the Student Village.</li>
            <li>
              To see the campus on another day, read the <Link href="/campus-tour">campus tour page</Link>, which lists blackout dates and visitor guidelines.
            </li>
          </ol>
        </Prose>
      </Section>

      <Section name="After Open House" width="narrow">
        <Prose>
          <p>
            Once you have chosen NUS, the next step is orientation. NUSSU leads the Freshman Orientation Programme (FOP) with the NUS Office of Student Affairs. Read
            the <Link href="/freshman-guide">freshman guide</Link> for camps, RAG &amp; Flag, Student Life Fair and Supernova.
          </p>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
          { label: "Halls", href: "/halls", text: "The six halls of residence" },
          { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
          { label: "Residential colleges", href: "/colleges", text: "CAPT, RC4, Tembusu, Ridge View and Acacia" },
          { label: "Campus tour", href: "/campus-tour", text: "Visit on another day" },
          { label: "Freshman", href: "/freshman", text: "NUSSU's page for new students" },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Open House dates"
        text="Dates and registration are on the NUS Open House page."
        primary={{ label: "NUS Open House page", href: OPEN_HOUSE }}
        secondary={{ label: "Freshman guide", href: "/freshman-guide" }}
      />
    </Page>
  );
}
