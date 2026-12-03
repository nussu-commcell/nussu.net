import Link from "next/link";
import { ResourceGuide } from "@/components/pages/resources/ResourceGuide";
import { resourceMetadata } from "@/components/pages/resources/meta";
import {
  CardGrid,
  EntityCard,
  Prose,
  Section,
  type FaqEntry,
} from "@/components/ds";

const PATH = "/welfare";

export const metadata = resourceMetadata({
  path: PATH,
  label: "Student Welfare",
  title: "NUS Student Welfare: Packs and Funds",
  description:
    "NUSSU welfare for NUS students: the Exam Welfare Pack, Freshman Welfare Gift, Resilience Fund and welfare projects.",
});

const faq: FaqEntry[] = [
  {
    q: "Who gets the Exam Welfare Pack?",
    a: "Students in the 10 major faculties, through their faculty. NUSSU gives the packs to the faculties, who pass them on.",
  },
  {
    q: "How do I get the Freshman Welfare Gift?",
    a: "Show your NUS admin card at UTown to claim a free T-shirt.",
  },
  {
    q: "Is the Resilience Fund still open?",
    a: "The 2026 round covered online courses taken between 1 January and 31 August 2026. NUSSU has confirmed that the fund runs again in AY2026/27 at the same time of year, opening in early February. Check the Resources page for the exact dates.",
  },
  {
    q: "Who runs NUSSU welfare?",
    a: "The Student Welfare Cell, led by the Student Welfare Secretary.",
  },
];

export default function WelfarePage() {
  return (
    <ResourceGuide
      path={PATH}
      label="Student Welfare"
      lead="NUSSU looks after student wellbeing through free packs, workshops and funds. The Student Welfare Cell runs them, led by the Student Welfare Secretary."
      faq={faq}
      sources={[
        { label: "NUSSU About", href: "https://nussu.net/about" },
        {
          label: "NUSSU Exam Welfare Pack",
          href: "https://nussu.net/work/exam-welfare-pack",
        },
        {
          label: "NUSSU Freshman Welfare Gift",
          href: "https://nussu.net/work/freshman-welfare-gift",
        },
        {
          label: "NUSSU welfare pack at Open House 2026, Instagram",
          href: "https://www.instagram.com/reel/DVjPRAAyFH3/",
        },
      ]}
      related={[
        {
          label: "Student support",
          href: "/student-support",
          text: "Who to ask about money, health, safety and study.",
        },
        {
          label: "Funding",
          href: "/funding",
          text: "Council Funding, Space Credits and software licences.",
        },
        { label: "Open House", href: "/open-house" },
        { label: "Exam Welfare Pack", href: "/work/exam-welfare-pack" },
        { label: "Freshman Welfare Gift", href: "/work/freshman-welfare-gift" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Contact Welfare",
        text: "nussu.studentwelfaresec@u.nus.edu",
        primary: {
          label: "Email the Welfare Cell",
          href: "mailto:nussu.studentwelfaresec@u.nus.edu",
        },
        secondary: { label: "Student support", href: "/student-support" },
      }}
    >
      <Section name="Exam pack">
        <Prose>
          <p>
            The Exam Welfare Pack is a morale boost for the exam period. NUSSU
            distributes it to the 10 major faculties, who pass it on to
            students. The edition described on the event page included food,
            cosmetics and e-vouchers. Read more on the{" "}
            <Link href="/work/exam-welfare-pack">Exam Welfare Pack page</Link>.
          </p>
        </Prose>
      </Section>

      <Section name="Recent packs">
        <Prose>
          <p>
            For the November 2026 exams, the pack held cleansers, a microfibre cloth, a notepad, drinks, snacks and sweets. Each faculty posted
            its own collection dates and venues, and some, such as the Science Club, asked students to show a matriculation card. Earlier in 2026,
            Welfare Projects ran Exam Perk-Me-Ups at the NUSSU Students&rsquo; Lounge on Level 4 of Yusof Ishak House, with coffee, tea, Milo and
            snacks, on 21 and 23 April.
          </p>
        </Prose>
      </Section>

      <Section name="Back to School">
        <Prose>
          <p>
            Welfare Projects opens the year with an annual Back to School event at UTown Town Plaza. The 2026 edition was on 2 September, from 11am to
            4pm, with booths from clubs and NUS offices such as the University Health Centre, NUS Mixed Martial Arts and NUS Bakers &amp; Cooks. The 2025
            edition on 25 August ran from 2pm to 6pm with free treats and a Freshman Welfare Shirt, and the 2024 edition came with Wellness Workshops.
            At Student Life Fair 2026, a free NUSSU welfare pack was given out at the Stephen Riady Centre on 13 August.
          </p>
          <p>Welfare Projects recruits each August for its internal and external main committee and sub-committee roles. Follow @nussuwelfare for the call.</p>
        </Prose>
      </Section>

      <Section name="Freshman gift">
        <Prose>
          <p>
            Incoming freshmen get a free T-shirt by showing their NUS admin
            card. It is given out at UTown. Read more on the{" "}
            <Link href="/work/freshman-welfare-gift">
              Freshman Welfare Gift page
            </Link>
            , and see the <a href="/freshman">Freshman page</a> for the
            orientation programme.
          </p>
        </Prose>
      </Section>

      <Section name="Projects">
        <Prose>
          <p>
            Welfare Projects is a subcommittee of the Welfare Cell. It plans
            activities for physical, mental and social wellbeing, from treasure
            hunts to midterm welfare and wellness workshops. Follow
            @nussuwelfare on Instagram for dates.
          </p>
        </Prose>
      </Section>

      <Section name="Resilience Fund">
        <Prose>
          <p>
            The NUSSU Students&rsquo; Resilience Fund reimbursed up to $400 for
            certifications from online courses taken between 1 January and 31
            August 2026. Applications opened on 2 February 2026. The Union also
            works with NUS offices on longer-term policy support. The forms and
            terms are on the <a href="/resources">Resources page</a>.
          </p>
        </Prose>
      </Section>

      <Section name="Open House">
        <Prose>
          <p>
            At the 2026 Open House Student Village, NUSSU gave visitors a
            welfare pack. See the <a href="/open-house">Open House guide</a>.
          </p>
        </Prose>
      </Section>

      <Section name="Welfare events">
        <CardGrid columns={2}>
          <EntityCard
            href="/work/exam-welfare-pack"
            title="Exam Welfare Pack"
            text="Snacks, skincare and e-vouchers for exam season."
            tag="Welfare"
            image={{
              src: "/framer/EyED9Aho2BHaF2F7397gVxZ2DFY.jpg",
              alt: "Two NUSSU volunteers holding paper welfare bags",
            }}
          />
          <EntityCard
            href="/work/freshman-welfare-gift"
            title="Freshman Welfare Gift"
            text="A free T-shirt for every incoming freshman."
            tag="Welfare"
            image={{
              src: "/framer/Z9plf2eNI5KtqXFaSjiJAIRSU.jpg",
              alt: "Students collecting welfare gift bags from a NUSSU table at UTown",
            }}
          />
        </CardGrid>
      </Section>

      <Section name="Help">
        <Prose>
          <p>
            For money, health and safety problems, see{" "}
            <a href="/student-support">Student Support</a>. To reach the Welfare
            Cell, email{" "}
            <a href="mailto:nussu.studentwelfaresec@u.nus.edu">
              nussu.studentwelfaresec@u.nus.edu
            </a>
            .
          </p>
        </Prose>
      </Section>
    </ResourceGuide>
  );
}
