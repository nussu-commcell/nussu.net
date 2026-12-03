import { ResourceGuide } from "@/components/pages/resources/ResourceGuide";
import { resourceMetadata } from "@/components/pages/resources/meta";
import { Button, Prose, Section, type FaqEntry } from "@/components/ds";

const PATH = "/academic-calendar";
/** The NUS Registrar owns the dates. This page links to them and never copies them. */
const REGISTRAR_CALENDAR = "https://www.nus.edu.sg/registrar/calendar";
const LOA =
  "https://www.nus.edu.sg/registrar/administrative-policies-procedures/undergraduate/leave-of-absence";
const EXAMS =
  "https://www.nus.edu.sg/registrar/academic-activities/examination";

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

export default function AcademicCalendarPage() {
  return (
    <ResourceGuide
      path={PATH}
      label="Academic Calendar"
      lead="How the NUS year is laid out, with a link to the official calendar. The Registrar owns the dates and they change, so this page does not copy them."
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
        {
          label: "Student support",
          href: "/student-support",
          text: "Who to ask about study, money, health and safety.",
        },
        {
          label: "Freshman guide",
          href: "/freshman-guide",
          text: "The orientation timeline for new students.",
        },
        { label: "Freshman", href: "/freshman" },
        { label: "Resources", href: "/resources" },
        { label: "NUSSU FAQ", href: "/faq" },
      ]}
      cta={{
        title: "Need help?",
        text: "Study problems have their own routes. Student Support shows who to ask.",
        primary: { label: "Student support", href: "/student-support" },
        secondary: { label: "All resources", href: "/resources" },
      }}
    >
      <Section name="Official calendar">
        <Prose>
          <p>
            The NUS Registrar publishes the academic calendar. Always check it
            for exact dates before you plan a trip, an internship or a leave of
            absence.
          </p>
        </Prose>
        <div>
          <Button href={REGISTRAR_CALENDAR} arrow>
            NUS Registrar calendar
          </Button>
        </div>
      </Section>

      <Section name="Semesters">
        <Prose>
          <p>
            For most schools the NUS year has two semesters and a special term.
            NUSSU&rsquo;s Resources page describes it the same way. The
            Registrar sets the start and end of each, so use the official
            calendar for the dates.
          </p>
        </Prose>
      </Section>

      <Section name="Recess Week">
        <Prose>
          <p>
            Recess Week matters because the deadline to apply for a leave of
            absence is the last day of Recess Week. Plan ahead if you think you
            may need one.
          </p>
        </Prose>
      </Section>

      <Section name="Exams">
        <Prose>
          <p>
            Students check their own examination timetable on the{" "}
            <a href={EXAMS} target="_blank" rel="noopener">
              Registrar&rsquo;s examination page
            </a>
            . The NUS student feedback exercise runs two weeks before each
            Semester Examination.
          </p>
        </Prose>
      </Section>

      <Section name="Orientation">
        <Prose>
          <p>
            Orientation camps for new students run over the summer before
            Semester 1. In 2026 they ran from June into August. See the{" "}
            <a href="/freshman-guide">Freshman guide</a> for what each camp is.
          </p>
        </Prose>
      </Section>

      <Section name="Leave">
        <Prose>
          <p>
            Apply for a leave of absence before the last day of Recess Week,
            through the{" "}
            <a href={LOA} target="_blank" rel="noopener">
              Registrar&rsquo;s leave of absence page
            </a>
            . For other study problems, see{" "}
            <a href="/student-support">Student Support</a>.
          </p>
        </Prose>
      </Section>
    </ResourceGuide>
  );
}
