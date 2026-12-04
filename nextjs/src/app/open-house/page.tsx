import Link from "next/link";
import type { Metadata } from "next";
import { Backpack, CalendarDays, GraduationCap, Home, LifeBuoy, MapPin, Presentation, Store, Tent, Users } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { pageMeta } from "@/components/pages/freshman/meta";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, Split, Steps } from "@/components/blocks";

const PATH = "/open-house";

export const metadata: Metadata = pageMeta({
  label: "Open House",
  description: "NUS Open House at University Town: what to see, the NUSSU Open House Student Village, and the questions to ask current students.",
  path: PATH,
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
    <GuidePage
      path={PATH}
      current="/freshman"
      crumbs={crumbs}
      hero={{
        eyebrow: "Freshman",
        title: "NUS Open House",
        lead: "The day prospective students and families see what studying at NUS is like. NUSSU runs the Student Village, where current students answer your questions.",
        chips: ["Talks", "Campus tours", "Student Village", "Welfare pack"],
        actions: [
          { label: "NUS Open House page", href: OPEN_HOUSE },
          { label: "Freshman guide", href: "/freshman-guide", variant: "outline" },
        ],
        image: PHOTOS.openHouse,
        photoTag: { label: "NUS120 Open House 2025", tone: "light" },
      }}
      facts={[
        { icon: CalendarDays, label: "2026 campus day", value: "Saturday 7 March 2026" },
        { icon: MapPin, label: "Venue", value: "University Town, 9am to 6pm" },
        { icon: Store, label: "Run by NUSSU", value: "The Open House Student Village" },
        { icon: Backpack, label: "For every visitor", value: "A welfare pack" },
      ]}
      faq={faq}
      related={[
        { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
        { label: "Halls", href: "/halls", text: "The six halls of residence" },
        { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
        { label: "Residential colleges", href: "/colleges", text: "CAPT, RC4, Tembusu, Ridge View and Acacia" },
        { label: "Campus tour", href: "/campus-tour", text: "Visit on another day" },
        { label: "Freshman", href: "/freshman", text: "NUSSU's page for new students" },
      ]}
      cta={{
        title: "Open House dates",
        text: "Dates and registration are on the NUS Open House page.",
        primary: { label: "NUS Open House page", href: OPEN_HOUSE },
        secondary: { label: "Freshman guide", href: "/freshman-guide" },
        image: PHOTOS.campusSign,
      }}
    >
      <Block id="overview" title="Overview" intro="Open House is one of the largest events at NUS each year.">
        <FeatureGrid
          columns={4}
          items={[
            { icon: Presentation, title: "Faculty talks", text: "Hear faculty talks before you choose a course." },
            { icon: GraduationCap, title: "Special classes", text: "Attend special classes." },
            { icon: MapPin, title: "Campus tours", text: "Join campus tours." },
            { icon: Users, title: "Student groups", text: "Meet student groups." },
          ]}
        />
        <Callout tone="info" icon={LifeBuoy} title="Ask the plain questions">
          The useful questions are the plain ones: what a normal week is like, where people live, which clubs are good and what a first-year does. The Student Village exists to answer those.
        </Callout>
      </Block>

      <Block id="2026-edition" tone="tint">
        <Split
          reverse
          image={PHOTOS.utown}
          title="2026 edition"
          chips={[{ label: "Saturday 7 March 2026", tone: "orange", icon: CalendarDays }]}
          points={[
            "The 2026 edition, called NUS120 Open House, took place at University Town (UTown) on the Kent Ridge campus, from 9am to 6pm.",
            "NUS Residential Life also listed an Open House session on Monday 2 March 2026 at 2pm for people interested in living on campus.",
          ]}
          actions={[{ label: "NUS Open House page", href: OPEN_HOUSE }]}
        >
          <p>
            NUS described the day as running from the future of learning to the pulse of student life, with talks, special classes and campus tours. Dates and registration for the next edition are on the{" "}
            <a href={OPEN_HOUSE} {...ext}>
              NUS Open House page
            </a>
            .
          </p>
        </Split>
      </Block>

      <Block id="student-village">
        <Split
          image={PHOTOS.boothGame}
          title="Student Village"
          chips={[{ label: "Run by NUSSU", tone: "orange", icon: Tent }]}
          points={[
            "Club showcases from student groups.",
            "A welfare pack for visitors.",
            "Current NUSSU members to answer questions about student life.",
          ]}
        >
          <p>
            The NUSSU Open House Student Village is a cosy set of booths run by current students. On 7 March 2026, NUSSU welcomed prospective freshmen and their families to explore life at NUS, with:
          </p>
        </Split>
        <Callout tone="alert" icon={Backpack} title="No need to prepare">
          Walk in, ask your questions and take the welfare pack.
        </Callout>
      </Block>

      <Block id="what-to-ask" title="What to ask" intro="Bring these to the Student Village, to the hall booths and to your faculty talks." tone="tint">
        <FeatureGrid
          columns={2}
          items={[
            {
              icon: Users,
              title: "Campus life",
              text: (
                <ul>
                  <li>What does a normal week look like in your course?</li>
                  <li>How much time do your CCAs take?</li>
                  <li>How did you make friends in the first month?</li>
                </ul>
              ),
            },
            {
              icon: Home,
              title: "Living on campus",
              text: (
                <ul>
                  <li>Which hall or college did you choose, and why?</li>
                  <li>What is the meal plan like?</li>
                  <li>
                    How hard was it to get a room? See the <Link href="/halls">halls guide</Link> and the <Link href="/colleges">colleges guide</Link>.
                  </li>
                </ul>
              ),
            },
            {
              icon: Tent,
              title: "Clubs",
              text: (
                <ul>
                  <li>How do I join, and can I try before I commit?</li>
                  <li>
                    Which faculty club does what? See the <Link href="/clubs">clubs guide</Link>.
                  </li>
                </ul>
              ),
            },
            {
              icon: LifeBuoy,
              title: "Support",
              text: (
                <ul>
                  <li>
                    What funds exist for students? See <Link href="/student-support">student support</Link>.
                  </li>
                  <li>Who do I speak to if I struggle?</li>
                </ul>
              ),
            },
          ]}
        />
      </Block>

      <Block id="visiting" title="Visiting">
        <Steps
          columns={4}
          items={[
            {
              title: "Register",
              text: (
                <p>
                  Register on the{" "}
                  <a href={OPEN_HOUSE} {...ext}>
                    NUS Open House page
                  </a>
                  .
                </p>
              ),
            },
            { title: "Arrive early", text: "UTown is the main venue." },
            { title: "Walk three stops", text: "One faculty talk, one campus tour and the Student Village." },
            {
              title: "Another day",
              text: (
                <p>
                  To see the campus on another day, read the <Link href="/campus-tour">campus tour page</Link>, which lists blackout dates and visitor guidelines.
                </p>
              ),
            },
          ]}
        />
      </Block>

      <Block id="after-open-house" tone="tint">
        <Split
          reverse
          image={PHOTOS.orientationBeach}
          title="After Open House"
          actions={[{ label: "Freshman guide", href: "/freshman-guide" }]}
        >
          <p>
            Once you have chosen NUS, the next step is orientation. NUSSU leads the Freshman Orientation Programme (FOP) with the NUS Office of Student Affairs. Read the <Link href="/freshman-guide">freshman guide</Link> for camps, RAG &amp; Flag, Student Life Fair and Supernova.
          </p>
        </Split>
      </Block>
    </GuidePage>
  );
}
