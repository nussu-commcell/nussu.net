import Link from "next/link";
import { Building2, Camera, HandCoins, Landmark, Leaf, Palette, Video, Wallet } from "lucide-react";
import { resourceMetadata } from "@/components/pages/resources/meta";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, Split, Steps } from "@/components/blocks";

const PATH = "/funding";

export const metadata = resourceMetadata({
  path: PATH,
  label: "Funding",
  title: "NUSSU Funding for Student Groups",
  description:
    "NUSSU Council Funding up to $1,500, Space Credits, Zoom and Adobe licences for NUS student groups and leaders.",
});

const faq: FaqEntry[] = [
  {
    q: "Who can apply?",
    a: "Registered student groups and student leaders, under the terms of each scheme. Read the terms on the Resources page before you apply.",
  },
  {
    q: "How much is Council Funding?",
    a: "Up to $1,500 per student-led initiative that benefits the NUS community.",
  },
  {
    q: "When does it open?",
    a: "The 2026 round was open until 31 August 2026. NUSSU has confirmed that the funds run again in AY2026/27 at the same times of year: the Resilience Fund opens in early February, and Council Funding and Space Credits stay open until 31 August. Check the Resources page each term for the exact dates.",
  },
  {
    q: "Can I get Adobe Creative Cloud through NUSSU?",
    a: "Student leaders of registered groups can apply for a semester-long licence. All other undergraduates can apply for a maximum of two months.",
  },
];

const ADOBE = "https://nusu.sharepoint.com/sites/NUSSUnet/SitePages/Adobe-Licensing-Scheme.aspx";

export default function FundingPage() {
  return (
    <GuidePage
      path={PATH}
      current="/resources"
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Funding" }]}
      hero={{
        eyebrow: "Resources",
        title: "Funding",
        lead: "NUSSU funds and supports student projects. If you lead a club or want to run an event for NUS students, start here.",
        chips: ["Council Funding", "Space Credits", "Zoom", "Adobe"],
        actions: [
          { label: "Open Resources", href: "/resources" },
          { label: "About NUSSU", href: "/about", variant: "outlineLight" },
        ],
        image: PHOTOS.workshop,
      }}
      facts={[
        { icon: HandCoins, label: "Council Funding", value: "Up to $1,500 per initiative" },
        { icon: Wallet, label: "Resilience Fund", value: "Up to $400 for online courses" },
        { icon: Building2, label: "Space Credits", value: "Open until 31 August 2026" },
        { icon: Palette, label: "Adobe Creative Cloud", value: "Semester licence for leaders" },
      ]}
      faq={faq}
      sources={[
        { label: "NUSSU About, President's message of 19 January 2026", href: "https://nussu.net/about" },
        { label: "NUSSU Resources", href: "https://nussu.net/resources" },
        { label: "NUSSU Adobe Licensing Scheme", href: ADOBE },
        { label: "NUS Sustainability Guide for Student-Led Events", href: "https://nus.edu/sustainability-guide" },
      ]}
      related={[
        { label: "Student support", href: "/student-support", text: "Financial aid, health, counselling and safety." },
        { label: "Welfare", href: "/welfare", text: "The Resilience Fund and welfare projects." },
        { label: "Sustainability", href: "/sustainability", text: "A guide and checklist for greener student events." },
        { label: "Clubs", href: "/clubs" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Find the forms",
        text: "The forms and terms for every NUSSU fund are on the Resources page.",
        primary: { label: "Open Resources", href: "/resources" },
        secondary: { label: "About NUSSU", href: "/about" },
        image: PHOTOS.workshopRoom,
      }}
    >
      <Block id="council-funding">
        <Split
          image={PHOTOS.studyTable}
          title="Council Funding"
          chips={[{ label: "Up to $1,500", tone: "orange", icon: HandCoins }]}
          points={[
            "Up to $1,500 for student-led initiatives that benefit the NUS community at large.",
            "NUSSU says its partnership with NUSOne this year allows it to support more student projects.",
            "Applications for the 2026 edition were open until 31 August 2026.",
          ]}
        />
      </Block>

      <Block id="space-credits" tone="tint">
        <Split
          reverse
          image={PHOTOS.boothGame}
          title="Space Credits"
          chips={[{ label: "With the Office of the Provost", tone: "blue", icon: Landmark }]}
          points={[
            "The Space Credits Fund eases the cost of booking venues in school compounds.",
            "It covers approved activities of registered student groups.",
            "Applications for the 2026 edition were open until 31 August 2026.",
          ]}
        />
      </Block>

      <Block id="amounts" title="Amounts" intro="The windows differ a little each year, so NUSSU confirms each one every term.">
        <FeatureGrid
          items={[
            {
              icon: HandCoins,
              title: "Students' Fund",
              chips: [{ label: "$300 to $1,000", tone: "orange" }],
              text: "NUSSU gave $90,000 to 226 students in the 45th term and pledged up to $100,000 in the 46th. The per capita income limit rose from $1,000 to $1,100 in April 2025. Applications for AY2025/26 ran from 26 March to 26 April 2026, with tiers based on academic record, extracurricular contribution and need.",
            },
            {
              icon: Wallet,
              title: "Resilience Fund",
              chips: [{ label: "Up to $400", tone: "orange" }],
              text: "For online course certifications. More than 30 students received about $10,000 in the 47th term.",
            },
            {
              icon: Palette,
              title: "Canva",
              chips: [{ label: "50 or more licences", tone: "orange" }],
              text: "50 or more Canva Business licences for constituent club leaders from AY2026/27.",
            },
          ]}
        />
      </Block>

      <Block id="licences" title="Licences" tone="tint">
        <FeatureGrid
          columns={2}
          tone="blue"
          items={[
            {
              icon: Video,
              title: "Zoom Premium",
              text: "The NUSSU Licensed Zoom Accounts for NUS Student Leaders Scheme gives key appointment holders of student groups access to Zoom Premium.",
            },
            {
              icon: Camera,
              title: "Adobe Creative Cloud",
              text: "The NUSSU scheme gives NUS students access to the Adobe suite. Student leaders of registered groups can apply for a semester-long licence. All other undergraduates can apply for a maximum of two months.",
              href: ADOBE,
              more: "Adobe Licensing Scheme page",
            },
          ]}
        />
      </Block>

      <Block id="how-to-apply" title="How to apply">
        <Steps
          items={[
            {
              title: "Check the dates",
              text: "They reset every academic year. NUSSU has confirmed that the funds run again in AY2026/27 at the same times of year: the Resilience Fund opens in early February, and Council Funding and Space Credits stay open until 31 August.",
            },
            { title: "Read the terms", text: "Read each scheme's terms first." },
            {
              title: "Use the forms",
              text: (
                <>
                  Applications run through the forms linked on the <Link href="/resources">Resources page</Link>. For other kinds of
                  help, see <Link href="/student-support">Student Support</Link>.
                </>
              ),
            },
          ]}
        />
        <Callout tone="info" icon={Leaf} title="Planning an event?" action={{ label: "Sustainability", href: "/sustainability", variant: "outline" }}>
          NUS and NUSSU published a guide for student-led events with a checklist.
        </Callout>
      </Block>
    </GuidePage>
  );
}
