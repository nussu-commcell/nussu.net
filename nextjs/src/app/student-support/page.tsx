import { ResourceGuide } from "@/components/pages/resources/ResourceGuide";
import { resourceMetadata } from "@/components/pages/resources/meta";
import { Prose, Section, type FaqEntry } from "@/components/ds";

const PATH = "/student-support";

export const metadata = resourceMetadata({
  path: PATH,
  label: "Student Support",
  title: "NUS Student Support Guide",
  description:
    "Where NUS students get help: NUSSU funds, financial aid, UHC, counselling, the Care Unit and student insurance.",
});

const faq: FaqEntry[] = [
  {
    q: "Where do I get financial help?",
    a: "Start with NUS financial aid, then the NUSSU Resilience Fund and your hall's bursaries.",
  },
  {
    q: "Can NUSSU give me money?",
    a: "NUSSU runs the Resilience Fund, which reimbursed up to $400 for online course certifications in 2026, and Council Funding for student projects.",
  },
  {
    q: "Who do I speak to about stress?",
    a: "University Counselling Services. If it involves sexual misconduct, the NUS Care Unit.",
  },
  {
    q: "What number do I call in an emergency?",
    a: "Call +65 6874 1616 for immediate danger on NUS.",
  },
  {
    q: "How do I raise a student issue?",
    a: "Use the feedback form in the footer of this site, or email the relevant NUSSU secretary from the About page.",
  },
];

export default function StudentSupportPage() {
  return (
    <ResourceGuide
      path={PATH}
      label="Student Support"
      lead="Most problems at NUS have a person or an office whose job is to help. Find who to ask about money, health, safety and study. In immediate danger on campus, call +65 6874 1616."
      faq={faq}
      sources={[
        { label: "NUSSU Resources", href: "https://nussu.net/resources" },
        { label: "NUSSU About", href: "https://nussu.net/about" },
        { label: "NUS Care Unit", href: "https://care.nus.edu.sg/" },
        {
          label: "NUS University Counselling Services",
          href: "https://nus.edu.sg/hwb/ucs/",
        },
        {
          label: "NUS appointments",
          href: "https://nus.edu.sg/hwb/book-an-appointment/",
        },
        {
          label: "NUS wellbeing resources for students",
          href: "https://nus.edu.sg/hwb/resource/students/",
        },
        {
          label: "NUS Student Insurance",
          href: "https://www.nus.edu.sg/uhc/billing-insurance/student-insurance",
        },
        {
          label: "NUS Office of Student Affairs, hostel options",
          href: "https://osa.nus.edu.sg/accommodation/hostel-options/",
        },
        {
          label: "PitStop@YIH, NUS News",
          href: "https://news.nus.edu.sg/yusof-ishak-house-reopens-as-the-epicentre-of-student-life-at-nus/",
        },
      ]}
      related={[
        {
          label: "Welfare",
          href: "/welfare",
          text: "Exam packs, the freshman gift and the Resilience Fund.",
        },
        {
          label: "Funding",
          href: "/funding",
          text: "Council Funding, Space Credits and software licences.",
        },
        {
          label: "Academic calendar",
          href: "/academic-calendar",
          text: "How the NUS year works and where the official dates live.",
        },
        {
          label: "Yusof Ishak House",
          href: "/yusof-ishak-house",
          text: "Where NUSSU is based, and home to PitStop.",
        },
        { label: "NUSSU FAQ", href: "/faq" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Contact NUSSU",
        text: "A problem that affects many students? Tell NUSSU and it can raise it with the University.",
        primary: { label: "Contact NUSSU", href: "/about" },
        secondary: { label: "All resources", href: "/resources" },
      }}
    >
      <Section name="Money">
        <Prose>
          <p>
            Money worries are one of the most common reasons students look for
            help. NUS has these routes.
          </p>
          <ul>
            <li>
              <strong>Financial aid.</strong> Helps supplement your
              undergraduate study and living expenses. Apply through NUS on the{" "}
              <a
                href="https://www.nus.edu.sg/oam/financial-aid"
                target="_blank"
                rel="noopener"
              >
                financial aid page
              </a>
              .
            </li>
            <li>
              <strong>Scholarships.</strong> NUS recognises outstanding academic
              achievement, leadership and talent. See the{" "}
              <a
                href="https://www.nus.edu.sg/oam/scholarships"
                target="_blank"
                rel="noopener"
              >
                scholarships page
              </a>
              .
            </li>
            <li>
              <strong>Bursaries.</strong> Some halls and colleges have their own
              donated bursaries. The Office of Student Affairs lists donated
              bursaries and scholarships for residential colleges on its{" "}
              <a
                href="https://osa.nus.edu.sg/accommodation/hostel-options/"
                target="_blank"
                rel="noopener"
              >
                hostel options page
              </a>
              .
            </li>
          </ul>
        </Prose>
      </Section>

      <Section name="NUSSU funds">
        <Prose>
          <p>NUSSU runs funds of its own. This is the 2026 edition.</p>
          <ul>
            <li>
              <strong>Students&rsquo; Resilience Fund.</strong> Reimbursement of
              up to $400 for certifications from online courses taken between 1
              January and 31 August 2026. Applications opened on 2 February
              2026.
            </li>
            <li>
              <strong>Council Funding.</strong> Up to $1,500 for student-led
              initiatives that benefit the NUS community. Open until 31 August
              2026.
            </li>
            <li>
              <strong>Space Credits Fund.</strong> Eases venue-booking costs in
              school compounds for approved activities of registered student
              groups, in partnership with the Office of the Provost. Open until
              31 August 2026.
            </li>
          </ul>
          <p>
            NUSSU has confirmed that these funds run again in AY2026/27 at the same times of year. Check the{" "}
            <a href="/resources">Resources page</a> for the exact dates, and see{" "}
            <a href="/welfare">Welfare</a> and <a href="/funding">Funding</a>.
          </p>
        </Prose>
      </Section>

      <Section name="Health">
        <Prose>
          <ul>
            <li>
              <strong>University Health Centre (UHC).</strong> NUS lists
              specialist consultations by appointment. Book through the{" "}
              <a
                href="https://nus.edu.sg/hwb/book-an-appointment/"
                target="_blank"
                rel="noopener"
              >
                NUS appointment page
              </a>
              .
            </li>
            <li>
              <strong>PitStop@YIH.</strong> A space in{" "}
              <a href="/yusof-ishak-house">Yusof Ishak House</a> where students
              can unwind through recreational activities.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section name="Counselling">
        <Prose>
          <p>
            University Counselling Services (UCS) invites students to approach
            them with personal goals or concerns, not only crises. Appointments
            are booked through the{" "}
            <a
              href="https://nus.edu.sg/hwb/ucs/"
              target="_blank"
              rel="noopener"
            >
              NUS Health and Wellbeing site
            </a>
            .
          </p>
          <p>
            NUS also has a wellness team and wellness resources through the
            Office of Student Affairs, and a student wellness section covering
            campus initiatives. Browse them on the{" "}
            <a
              href="https://nus.edu.sg/hwb/resource/students/"
              target="_blank"
              rel="noopener"
            >
              wellbeing resources page
            </a>
            .
          </p>
          <p>
            If you are worried about a friend, tell UCS or the Care Unit. You do
            not have to be sure it is serious.
          </p>
        </Prose>
      </Section>

      <Section name="Safety">
        <Prose>
          <p>
            The{" "}
            <a href="https://care.nus.edu.sg/" target="_blank" rel="noopener">
              NUS Care Unit
            </a>{" "}
            supports students who experience sexual misconduct of any kind. You
            can reach out to the Care Unit for support and information on your
            options.
          </p>
          <p>
            For danger right now, call{" "}
            <a href="tel:+6568741616">+65 6874 1616</a>. NUSSU also lists the
            NUS hotlines on its <a href="/resources">Resources page</a>.
          </p>
        </Prose>
      </Section>

      <Section name="Insurance">
        <Prose>
          <p>
            NUS provides medical and personal accident insurance coverage for
            students. Read the terms on the{" "}
            <a
              href="https://www.nus.edu.sg/uhc/billing-insurance/student-insurance"
              target="_blank"
              rel="noopener"
            >
              NUS student insurance page
            </a>
            .
          </p>
        </Prose>
      </Section>

      <Section name="Academic">
        <Prose>
          <p>Study problems have their own routes.</p>
          <ul>
            <li>
              <strong>Leave of absence.</strong> The application deadline is the
              last day of Recess Week.
            </li>
            <li>
              <strong>Student feedback.</strong> NUS runs feedback surveys two
              weeks before each Semester Examination.
            </li>
            <li>
              <strong>Examination information.</strong> Students check their own
              examination timetable.
            </li>
            <li>
              <strong>Degree verification.</strong> NUS issues self-verifiable
              electronic degree scrolls and graduate diplomas.
            </li>
            <li>
              <strong>Academic calendar.</strong> Two semesters and a special
              term. See the <a href="/academic-calendar">Academic calendar</a>.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section name="NUSSU help">
        <Prose>
          <p>
            NUSSU represents every full-time undergraduate to the University. If
            a problem affects many students, such as a timetable clash, a policy
            or a fee, NUSSU can raise it. The Union says it has pushed 67+
            changes for students. The Student Welfare Secretary and the Welfare
            Cell look after wellbeing and welfare projects.
          </p>
          <p>To reach NUSSU:</p>
          <ul>
            <li>Use the feedback form in the footer of this site.</li>
            <li>
              Email the role mailboxes on the <a href="/about">About page</a>,
              such as{" "}
              <a href="mailto:nussu.studentwelfaresec@u.nus.edu">
                nussu.studentwelfaresec@u.nus.edu
              </a>
              .
            </li>
            <li>Follow @nussuwelfare on Instagram for welfare projects.</li>
          </ul>
          <p>
            NUSSU does not replace medical, counselling or safety services. For
            those, use the offices above.
          </p>
        </Prose>
      </Section>
    </ResourceGuide>
  );
}
