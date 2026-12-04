import Link from "next/link";
import { Brain, CalendarDays, Gift, HeartPulse, Package, Shirt, Users, Wallet } from "lucide-react";
import { resourceMetadata } from "@/components/pages/resources/meta";
import type { FaqEntry } from "@/components/ds";
import {
  Block,
  Callout,
  Channels,
  FeatureGrid,
  GuidePage,
  PHOTOS,
  PhotoCards,
  Split,
  Stats,
  Timeline,
} from "@/components/blocks";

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
    <GuidePage
      path={PATH}
      current="/resources"
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Student Welfare" }]}
      hero={{
        eyebrow: "Resources",
        title: "Student Welfare",
        lead: "NUSSU looks after student wellbeing through free packs, workshops and funds. The Student Welfare Cell runs them, led by the Student Welfare Secretary.",
        chips: ["Exam packs", "Freshman gift", "Resilience Fund", "Projects"],
        actions: [
          { label: "Email the Welfare Cell", href: "mailto:nussu.studentwelfaresec@u.nus.edu" },
          { label: "Student support", href: "/student-support", variant: "outlineLight" },
        ],
        image: PHOTOS.welfarePacks,
      }}
      facts={[
        { icon: Package, label: "Exam Welfare Pack", value: "10 major faculties" },
        { icon: Shirt, label: "Freshman Welfare Gift", value: "Free T-shirt at UTown" },
        { icon: Wallet, label: "Resilience Fund", value: "Up to $400 (2026)" },
        { icon: CalendarDays, label: "Back to School 2026", value: "2 September, UTown Town Plaza" },
      ]}
      faq={faq}
      sources={[
        { label: "NUSSU About", href: "https://nussu.net/about" },
        { label: "NUSSU Exam Welfare Pack", href: "https://nussu.net/work/exam-welfare-pack" },
        { label: "NUSSU Freshman Welfare Gift", href: "https://nussu.net/work/freshman-welfare-gift" },
        { label: "NUSSU welfare pack at Open House 2026, Instagram", href: "https://www.instagram.com/reel/DVjPRAAyFH3/" },
      ]}
      related={[
        { label: "Student support", href: "/student-support", text: "Who to ask about money, health, safety and study." },
        { label: "Funding", href: "/funding", text: "Council Funding, Space Credits and software licences." },
        { label: "Open House", href: "/open-house" },
        { label: "Exam Welfare Pack", href: "/work/exam-welfare-pack" },
        { label: "Freshman Welfare Gift", href: "/work/freshman-welfare-gift" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Contact Welfare",
        text: "nussu.studentwelfaresec@u.nus.edu",
        primary: { label: "Email the Welfare Cell", href: "mailto:nussu.studentwelfaresec@u.nus.edu" },
        secondary: { label: "Student support", href: "/student-support" },
        image: PHOTOS.freshmanGift2,
      }}
    >
      <Block id="exam-pack">
        <Split
          image={PHOTOS.welfareQueue}
          title="Exam pack"
          chips={[{ label: "10 major faculties", tone: "orange", icon: Package }]}
          points={[
            "NUSSU distributes the pack to the 10 major faculties, who pass it on to students.",
            "The edition described on the event page included food, cosmetics and e-vouchers.",
          ]}
          actions={[{ label: "Exam Welfare Pack page", href: "/work/exam-welfare-pack" }]}
        >
          <p>The Exam Welfare Pack is a morale boost for the exam period.</p>
        </Split>
      </Block>

      <Block id="recent-packs" title="Recent packs" tone="tint" intro="What the packs and exam-season treats held in 2026.">
        <Timeline
          items={[
            {
              label: "21 and 23 April",
              title: "Exam Perk-Me-Ups",
              text: "Welfare Projects ran them at the NUSSU Students' Lounge on Level 4 of Yusof Ishak House, with coffee, tea, Milo and snacks.",
            },
            {
              label: "13 August",
              title: "Student Life Fair 2026",
              text: "A free NUSSU welfare pack was given out at the Stephen Riady Centre.",
            },
            {
              label: "November 2026 exams",
              title: "The exam pack",
              text: "The pack held cleansers, a microfibre cloth, a notepad, drinks, snacks and sweets. Each faculty posted its own collection dates and venues, and some, such as the Science Club, asked students to show a matriculation card.",
            },
          ]}
        />
      </Block>

      <Block id="back-to-school" title="Back to School" intro="Welfare Projects opens the year with an annual Back to School event at UTown Town Plaza.">
        <Timeline
          items={[
            {
              label: "2 September 2026",
              title: "11am to 4pm",
              text: "Booths from clubs and NUS offices such as the University Health Centre, NUS Mixed Martial Arts and NUS Bakers & Cooks.",
            },
            {
              label: "25 August 2025",
              title: "2pm to 6pm",
              text: "Free treats and a Freshman Welfare Shirt.",
            },
            { label: "2024", title: "Wellness Workshops", text: "The 2024 edition came with Wellness Workshops." },
          ]}
        />
        <Callout tone="info" title="Join Welfare Projects" icon={Users}>
          Welfare Projects recruits each August for its internal and external main committee and sub-committee roles. Follow{" "}
          <a href="https://www.instagram.com/nussuwelfare/" target="_blank" rel="noopener">
            @nussuwelfare
          </a>{" "}
          for the call.
        </Callout>
      </Block>

      <Block id="freshman-gift" tone="tint">
        <Split
          reverse
          image={PHOTOS.freshmanGift}
          title="Freshman gift"
          chips={[{ label: "Free T-shirt", tone: "orange", icon: Gift }]}
          points={[
            "Incoming freshmen get a free T-shirt by showing their NUS admin card.",
            "It is given out at UTown.",
          ]}
          actions={[
            { label: "Freshman Welfare Gift page", href: "/work/freshman-welfare-gift" },
            { label: "Freshman page", href: "/freshman", variant: "outline" },
          ]}
        >
          <p>
            See the <Link href="/freshman">Freshman page</Link> for the orientation programme.
          </p>
        </Split>
      </Block>

      <Block
        id="projects"
        title="Projects"
        intro="Welfare Projects is a subcommittee of the Welfare Cell. It plans activities for physical, mental and social wellbeing, from treasure hunts to midterm welfare and wellness workshops."
      >
        <FeatureGrid
          items={[
            { icon: HeartPulse, title: "Physical wellbeing", text: "Welfare Projects plans activities for physical wellbeing." },
            { icon: Brain, title: "Mental wellbeing", text: "Welfare Projects plans activities for mental wellbeing." },
            { icon: Users, title: "Social wellbeing", text: "Welfare Projects plans activities for social wellbeing." },
          ]}
        />
        <Channels
          columns={2}
          items={[{ label: "Welfare projects", value: "@nussuwelfare", href: "https://www.instagram.com/nussuwelfare/" }]}
        />
      </Block>

      <Block id="resilience-fund" title="Resilience Fund" tone="tint">
        <Stats
          items={[
            { value: "$400", label: "Most reimbursed for online course certifications" },
            { value: "2 Feb 2026", label: "Applications opened" },
            { value: "1 Jan to 31 Aug", label: "Online courses covered in 2026" },
          ]}
        />
        <Callout tone="info" icon={Wallet} title="Forms and terms" action={{ label: "Resources page", href: "/resources", variant: "outline" }}>
          The NUSSU Students&rsquo; Resilience Fund reimbursed up to $400 for certifications from online courses taken between 1 January and
          31 August 2026. The Union also works with NUS offices on longer-term policy support. The forms and terms are on the{" "}
          <Link href="/resources">Resources page</Link>.
        </Callout>
      </Block>

      <Block id="welfare-events" title="Welfare events">
        <PhotoCards
          columns={2}
          items={[
            {
              href: "/work/exam-welfare-pack",
              title: "Exam Welfare Pack",
              text: "Snacks, skincare and e-vouchers for exam season.",
              image: { src: "/framer/EyED9Aho2BHaF2F7397gVxZ2DFY.jpg", alt: "Two NUSSU volunteers holding paper welfare bags" },
              chips: [{ label: "Welfare", tone: "orange" }],
              more: "Exam Welfare Pack",
            },
            {
              href: "/work/freshman-welfare-gift",
              title: "Freshman Welfare Gift",
              text: "A free T-shirt for every incoming freshman.",
              image: { src: "/framer/Z9plf2eNI5KtqXFaSjiJAIRSU.jpg", alt: "Students collecting welfare gift bags from a NUSSU table at UTown" },
              chips: [{ label: "Welfare", tone: "orange" }],
              more: "Freshman Welfare Gift",
            },
          ]}
        />
        <Callout tone="info" title="At Open House 2026" action={{ label: "Open House guide", href: "/open-house", variant: "outline" }}>
          At the 2026 Open House Student Village, NUSSU gave visitors a welfare pack.
        </Callout>
      </Block>

      <Block id="help" title="Help" tone="tint">
        <Channels
          columns={2}
          items={[
            {
              kind: "email",
              label: "Student Welfare Secretary",
              value: "nussu.studentwelfaresec@u.nus.edu",
              href: "mailto:nussu.studentwelfaresec@u.nus.edu",
            },
            { kind: "web", label: "Money, health and safety", value: "Student Support", href: "/student-support" },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
