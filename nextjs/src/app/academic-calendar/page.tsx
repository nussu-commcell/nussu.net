import Link from "next/link";
import { CalendarClock, CalendarDays, ClipboardList, FileText, Plane, Tent } from "lucide-react";
import { resourceMetadata } from "@/components/pages/resources/meta";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, Split, Steps } from "@/components/blocks";

const PATH = "/academic-calendar";
/** The NUS Registrar owns the dates. This page links to them and never copies them. */
const REGISTRAR_CALENDAR = "https://www.nus.edu.sg/registrar/calendar";
const LOA = "https://www.nus.edu.sg/registrar/administrative-policies-procedures/undergraduate/leave-of-absence";
const EXAMS = "https://www.nus.edu.sg/registrar/academic-activities/examination";

export const metadata = resourceMetadata({
  path: PATH,
  label: "Academic Calendar",
  title: "NUS Academic Calendar Guide",
  description:
    "How the NUS year works: two semesters and a special term, Recess Week, exams, and where the official calendar lives.",
});

const faq: FaqEntry[] = [
  {
    q: "Where is the official NUS academic calendar?",
    a: "On the NUS Registrar's website, at nus.edu.sg/registrar/calendar. The Registrar sets the dates for every semester and special term.",
  },
  {
    q: "When is Recess Week?",
    a: "Check the official calendar for the year. The Registrar sets it, and the dates change from year to year.",
  },
  {
    q: "What is the deadline for a leave of absence?",
    a: "The application deadline is the last day of Recess Week.",
  },
  {
    q: "When do NUS students give feedback on modules?",
    a: "NUS runs the student feedback exercise two weeks before each Semester Examination.",
  },
];

const ext = { target: "_blank", rel: "noopener" } as const;

export default function AcademicCalendarPage() {
  return (
    <GuidePage
      path={PATH}
      current="/resources"
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Academic Calendar" }]}
      hero={{
        eyebrow: "Resources",
        title: "Academic Calendar",
        lead: "How the NUS year is laid out, with a link to the official calendar. The Registrar owns the dates and they change, so this page does not copy them.",
        chips: ["Semesters", "Recess Week", "Exams", "Leave"],
        actions: [
          { label: "NUS Registrar calendar", href: REGISTRAR_CALENDAR },
          { label: "Student support", href: "/student-support", variant: "outlineLight" },
        ],
        image: PHOTOS.studyLaptops,
      }}
      facts={[
        { icon: CalendarDays, label: "The NUS year", value: "Two semesters and a special term" },
        { icon: CalendarClock, label: "Leave of absence deadline", value: "Last day of Recess Week" },
        { icon: ClipboardList, label: "Student feedback", value: "Two weeks before each Semester Examination" },
        {
          icon: FileText,
          label: "Official dates",
          value: (
            <a href={REGISTRAR_CALENDAR} {...ext}>
              NUS Registrar calendar
            </a>
          ),
        },
      ]}
      faq={faq}
      sources={[
        { label: "NUS Registrar academic calendar", href: REGISTRAR_CALENDAR },
        { label: "NUSSU Resources", href: "https://nussu.net/resources" },
        { label: "NUS Registrar, leave of absence", href: LOA },
        { label: "NUS Registrar, examinations", href: EXAMS },
        {
          label: "NUS Registrar, student feedback",
          href: "https://www.nus.edu.sg/registrar/administrative-policies-procedures/graduate/student-feedback",
        },
      ]}
      related={[
        { label: "Student support", href: "/student-support", text: "Who to ask about study, money, health and safety." },
        { label: "Freshman guide", href: "/freshman-guide", text: "The orientation timeline for new students." },
        { label: "Freshman", href: "/freshman" },
        { label: "Resources", href: "/resources" },
        { label: "NUSSU FAQ", href: "/faq" },
      ]}
      cta={{
        title: "Need help?",
        text: "Study problems have their own routes. Student Support shows who to ask.",
        primary: { label: "Student support", href: "/student-support" },
        secondary: { label: "All resources", href: "/resources" },
        image: PHOTOS.studentsWalking,
      }}
    >
      <Block id="official-calendar">
        <Split
          image={PHOTOS.library}
          title="Official calendar"
          actions={[{ label: "NUS Registrar calendar", href: REGISTRAR_CALENDAR }]}
        >
          <p>
            The NUS Registrar publishes the academic calendar. Always check it for exact dates before you plan a trip, an internship or
            a leave of absence.
          </p>
        </Split>
      </Block>

      <Block id="semesters" title="Semesters" tone="tint">
        <FeatureGrid
          items={[
            { icon: CalendarDays, title: "Two semesters", text: "For most schools the NUS year has two semesters." },
            { icon: Tent, title: "A special term", text: "Alongside the two semesters. NUSSU's Resources page describes the year the same way." },
            { icon: CalendarClock, title: "Dates change", text: "The Registrar sets the start and end of each, so use the official calendar for the dates." },
          ]}
        />
      </Block>

      <Block id="recess-week" title="Recess Week">
        <Callout
          icon={CalendarClock}
          title="The leave of absence deadline is the last day of Recess Week"
          action={{ label: "Leave of absence page", href: LOA }}
        >
          Plan ahead if you think you may need one.
        </Callout>
      </Block>

      <Block id="exams" tone="tint">
        <Split
          reverse
          image={PHOTOS.studyWriting}
          title="Exams"
          points={[
            "Students check their own examination timetable on the Registrar's examination page.",
            "The NUS student feedback exercise runs two weeks before each Semester Examination.",
          ]}
          actions={[{ label: "Examination page", href: EXAMS }]}
        />
      </Block>

      <Block id="leave" title="Leave">
        <Steps
          items={[
            { title: "Plan ahead", text: "The deadline is the last day of Recess Week." },
            {
              title: "Apply",
              text: (
                <>
                  Use the{" "}
                  <a href={LOA} {...ext}>
                    Registrar&rsquo;s leave of absence page
                  </a>{" "}
                  before the last day of Recess Week.
                </>
              ),
            },
            {
              title: "Other study problems",
              text: (
                <>
                  See <Link href="/student-support">Student Support</Link>.
                </>
              ),
            },
          ]}
        />
      </Block>

      <Block id="orientation" tone="tint">
        <Callout
          tone="info"
          icon={Plane}
          title="Orientation"
          action={{ label: "Freshman guide", href: "/freshman-guide", variant: "outline" }}
        >
          Orientation camps for new students run over the summer before Semester 1. In 2026 they ran from June into August. See the
          Freshman guide for what each camp is.
        </Callout>
      </Block>
    </GuidePage>
  );
}
