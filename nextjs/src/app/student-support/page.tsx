import Link from "next/link";
import {
  Award,
  GraduationCap,
  HandCoins,
  HandHeart,
  Landmark,
  Mail,
  ShieldCheck,
  Siren,
  Stethoscope,
  Umbrella,
  Wallet,
} from "lucide-react";
import { resourceMetadata } from "@/components/pages/resources/meta";
import type { FaqEntry } from "@/components/ds";
import { FEEDBACK_URL } from "@/components/shell/data";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Split, Stats } from "@/components/blocks";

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

const ext = { target: "_blank", rel: "noopener" } as const;

export default function StudentSupportPage() {
  return (
    <GuidePage
      path={PATH}
      current="/resources"
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Student Support" }]}
      hero={{
        eyebrow: "Resources",
        title: "Student Support",
        lead: "Most problems at NUS have a person or an office whose job is to help. Find who to ask about money, health, safety and study. In immediate danger on campus, call +65 6874 1616.",
        chips: ["Money", "Health", "Counselling", "Safety", "Study"],
        actions: [
          { label: "Call +65 6874 1616", href: "tel:+6568741616" },
          { label: "Contact NUSSU", href: "/about" },
        ],
        image: PHOTOS.fieldFriends,
        photoTag: { label: "For every NUS student", tone: "light" },
      }}
      facts={[
        { icon: Siren, label: "Emergency on campus", value: <a href="tel:+6568741616">+65 6874 1616</a> },
        { icon: Wallet, label: "Resilience Fund", value: "Up to $400 back (2026)" },
        { icon: HandCoins, label: "Council Funding", value: "Up to $1,500 per initiative" },
        {
          icon: Mail,
          label: "Student Welfare Secretary",
          value: <a href="mailto:nussu.studentwelfaresec@u.nus.edu">Email the secretary</a>,
        },
      ]}
      faq={faq}
      sources={[
        { label: "NUSSU Resources", href: "https://nussu.net/resources" },
        { label: "NUSSU About", href: "https://nussu.net/about" },
        { label: "NUS Care Unit", href: "https://care.nus.edu.sg/" },
        { label: "NUS University Counselling Services", href: "https://nus.edu.sg/hwb/ucs/" },
        { label: "NUS appointments", href: "https://nus.edu.sg/hwb/book-an-appointment/" },
        { label: "NUS wellbeing resources for students", href: "https://nus.edu.sg/hwb/resource/students/" },
        { label: "NUS Student Insurance", href: "https://www.nus.edu.sg/uhc/billing-insurance/student-insurance" },
        { label: "NUS Office of Student Affairs, hostel options", href: "https://osa.nus.edu.sg/accommodation/hostel-options/" },
        {
          label: "PitStop@YIH, NUS News",
          href: "https://news.nus.edu.sg/yusof-ishak-house-reopens-as-the-epicentre-of-student-life-at-nus/",
        },
      ]}
      related={[
        { label: "Welfare", href: "/welfare", text: "Exam packs, the freshman gift and the Resilience Fund." },
        { label: "Funding", href: "/funding", text: "Council Funding, Space Credits and software licences." },
        { label: "Academic calendar", href: "/academic-calendar", text: "How the NUS year works and where the official dates live." },
        { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "Where NUSSU is based, and home to PitStop." },
        { label: "NUSSU FAQ", href: "/faq", text: "Short answers about the Union.", image: PHOTOS.foosball },
        { label: "About NUSSU", href: "/about", text: "Who runs the Union this year." },
      ]}
      cta={{
        title: "Contact NUSSU",
        text: "A problem that affects many students? Tell NUSSU and it can raise it with the University.",
        primary: { label: "Contact NUSSU", href: "/about" },
        secondary: { label: "All resources", href: "/resources" },
        image: PHOTOS.council,
      }}
    >
      <Block top="small">
        <Callout
          title="In danger right now?"
          action={{ label: "Call +65 6874 1616", href: "tel:+6568741616" }}
          icon={Siren}
        >
          For danger right now on NUS, call +65 6874 1616. NUSSU also lists the NUS hotlines on its{" "}
          <Link href="/resources">Resources page</Link>.
        </Callout>
      </Block>

      <Block id="money" title="Money" intro="Money worries are one of the most common reasons students look for help. NUS has these routes.">
        <FeatureGrid
          items={[
            {
              icon: Landmark,
              title: "Financial aid",
              text: "Helps supplement your undergraduate study and living expenses. Apply through NUS on the financial aid page.",
              href: "https://www.nus.edu.sg/oam/financial-aid",
              more: "Financial aid page",
            },
            {
              icon: Award,
              title: "Scholarships",
              text: "NUS recognises outstanding academic achievement, leadership and talent.",
              href: "https://www.nus.edu.sg/oam/scholarships",
              more: "Scholarships page",
            },
            {
              icon: HandHeart,
              title: "Bursaries",
              text: "Some halls and colleges have their own donated bursaries. The Office of Student Affairs lists donated bursaries and scholarships for residential colleges.",
              href: "https://osa.nus.edu.sg/accommodation/hostel-options/",
              more: "Hostel options page",
            },
          ]}
        />
      </Block>

      <Block id="nussu-funds" title="NUSSU funds" intro="NUSSU runs funds of its own. This is the 2026 edition." tone="tint">
        <FeatureGrid
          tone="blue"
          items={[
            {
              icon: Wallet,
              title: "Students' Resilience Fund",
              chips: [{ label: "Up to $400", tone: "orange" }],
              text: "Reimbursement of up to $400 for certifications from online courses taken between 1 January and 31 August 2026. Applications opened on 2 February 2026.",
            },
            {
              icon: HandCoins,
              title: "Council Funding",
              chips: [{ label: "Up to $1,500", tone: "orange" }],
              text: "Up to $1,500 for student-led initiatives that benefit the NUS community. Open until 31 August 2026.",
            },
            {
              icon: Landmark,
              title: "Space Credits Fund",
              chips: [{ label: "Venue costs", tone: "orange" }],
              text: "Eases venue-booking costs in school compounds for approved activities of registered student groups, in partnership with the Office of the Provost. Open until 31 August 2026.",
            },
          ]}
        />
        <Callout tone="info" title="Running again in AY2026/27" action={{ label: "See Funding", href: "/funding", variant: "outline" }}>
          NUSSU has confirmed that these funds run again in AY2026/27 at the same times of year. Check the{" "}
          <Link href="/resources">Resources page</Link> for the exact dates, and see <Link href="/welfare">Welfare</Link> and{" "}
          <Link href="/funding">Funding</Link>.
        </Callout>
      </Block>

      <Block id="health">
        <Split
          image={PHOTOS.uhc}
          title="Health"
          chips={[{ label: "University Health Centre", tone: "blue", icon: Stethoscope }]}
          points={[
            <>
              <strong>University Health Centre (UHC).</strong> NUS lists specialist consultations by appointment. Book through the{" "}
              <a href="https://nus.edu.sg/hwb/book-an-appointment/" {...ext}>
                NUS appointment page
              </a>
              .
            </>,
            <>
              <strong>PitStop@YIH.</strong> A space in <Link href="/yusof-ishak-house">Yusof Ishak House</Link> where students can
              unwind through recreational activities.
            </>,
          ]}
          actions={[{ label: "Book an appointment", href: "https://nus.edu.sg/hwb/book-an-appointment/" }]}
        />
      </Block>

      <Block id="counselling">
        <Split
          reverse
          image={PHOTOS.counselling}
          title="Counselling"
          actions={[
            { label: "University Counselling Services", href: "https://nus.edu.sg/hwb/ucs/" },
            { label: "Wellbeing resources", href: "https://nus.edu.sg/hwb/resource/students/" },
          ]}
        >
          <p>
            University Counselling Services (UCS) invites students to approach them with personal goals or concerns, not only crises.
            Appointments are booked through the NUS Health and Wellbeing site.
          </p>
          <p>
            NUS also has a wellness team and wellness resources through the Office of Student Affairs, and a student wellness section
            covering campus initiatives.
          </p>
          <p>
            <strong>If you are worried about a friend, tell UCS or the Care Unit.</strong> You do not have to be sure it is serious.
          </p>
        </Split>
      </Block>

      <Block id="safety" title="Safety and insurance" intro="Who to contact when something has happened, and what cover every student has.">
        <FeatureGrid
          items={[
            {
              icon: ShieldCheck,
              title: "NUS Care Unit",
              text: "Supports students who experience sexual misconduct of any kind. You can reach out to the Care Unit for support and information on your options.",
              href: "https://care.nus.edu.sg/",
              more: "NUS Care Unit",
            },
            {
              icon: Siren,
              title: "Emergency line",
              text: "For danger right now, call +65 6874 1616. NUSSU also lists the NUS hotlines on its Resources page.",
              href: "tel:+6568741616",
              more: "Call +65 6874 1616",
            },
            {
              icon: Umbrella,
              title: "Student insurance",
              text: "NUS provides medical and personal accident insurance coverage for students. Read the terms on the NUS student insurance page.",
              href: "https://www.nus.edu.sg/uhc/billing-insurance/student-insurance",
              more: "Student insurance page",
            },
          ]}
        />
      </Block>

      <Block id="academic" title="Academic" intro="Study problems have their own routes.">
        <PhotoCards
          items={[
            { image: PHOTOS.nusFolder, title: "Leave of absence", text: "The application deadline is the last day of Recess Week." },
            { image: PHOTOS.lifelong, title: "Student feedback", text: "NUS runs feedback surveys two weeks before each Semester Examination." },
            { image: PHOTOS.studyWriting, title: "Examination information", text: "Students check their own examination timetable." },
            { image: PHOTOS.awards, title: "Degree verification", text: "NUS issues self-verifiable electronic degree scrolls and graduate diplomas." },
            {
              image: PHOTOS.studyLaptops,
              title: "Academic calendar",
              text: "Two semesters and a special term.",
              href: "/academic-calendar",
              more: "Academic calendar",
              chips: [{ label: "Guide", tone: "orange" }],
            },
            {
              image: PHOTOS.library,
              title: "Exam welfare",
              text: "Free packs for students, sent to the 10 major faculties to hand out.",
              href: "/welfare",
              more: "Welfare",
              chips: [{ label: "NUSSU", tone: "orange" }],
            },
          ]}
        />
      </Block>

      <Block id="nussu-help" tone="tint">
        <Split
          image={PHOTOS.welfareQueue}
          title="NUSSU help"
          actions={[{ label: "Feedback form", href: FEEDBACK_URL }]}
        >
          <p>
            NUSSU represents every full-time undergraduate to the University. If a problem affects many students, such as a timetable
            clash, a policy or a fee, NUSSU can raise it. The Student Welfare Secretary and the Welfare Cell look after wellbeing and
            welfare projects.
          </p>
        </Split>
        <Stats
          items={[
            { value: "67+", label: "Changes the Union says it has pushed for students" },
            { value: "$400", label: "Most the Resilience Fund reimbursed in 2026" },
            { value: "$1,500", label: "Most Council Funding gives one initiative" },
          ]}
        />
        <Channels
          items={[
            { kind: "form", label: "Feedback form", value: "In the footer of every page", href: FEEDBACK_URL },
            {
              label: "Student Welfare Secretary",
              value: "nussu.studentwelfaresec@u.nus.edu",
              href: "mailto:nussu.studentwelfaresec@u.nus.edu",
            },
            { label: "Welfare projects", value: "@nussuwelfare", href: "https://www.instagram.com/nussuwelfare/" },
          ]}
        />
        <Callout tone="dark" icon={GraduationCap} title="NUSSU does not replace medical, counselling or safety services.">
          For those, use the offices above. Role mailboxes for every NUSSU secretary are on the{" "}
          <Link href="/about" style={{ color: "inherit" }}>
            About page
          </Link>
          .
        </Callout>
      </Block>

    </GuidePage>
  );
}
