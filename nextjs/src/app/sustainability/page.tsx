import Link from "next/link";
import { Building2, ClipboardCheck, HandCoins, Lightbulb, Map, Users } from "lucide-react";
import { resourceMetadata } from "@/components/pages/resources/meta";
import { SITE_URL } from "@/lib/site";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, Split, Timeline } from "@/components/blocks";

const PATH = "/sustainability";
const GUIDE_URL = "https://nus.edu/sustainability-guide";

export const metadata = resourceMetadata({
  path: PATH,
  label: "Sustainability",
  title: "NUS Sustainability Guide for Student Events",
  description:
    "The NUS Sustainability Guide for Student-Led Events: practical tips and a checklist for project directors.",
});

const faq: FaqEntry[] = [
  {
    q: "What is the NUS Sustainability Guide for Student-Led Events?",
    a: "A resource for student organisations with practical tips on sustainable event planning and a checklist for project directors.",
  },
  {
    q: "Who is the guide for?",
    a: "Project directors and committees of student groups that run events, camps, fairs or floats.",
  },
  {
    q: "How did the guide come about?",
    a: "It follows conversations between NUSSU and the NUS Office of Student Affairs in mid-2025.",
  },
];

export default function SustainabilityPage() {
  return (
    <GuidePage
      path={PATH}
      current="/resources"
      crumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Sustainability" }]}
      hero={{
        eyebrow: "Resources",
        title: "Sustainability",
        lead: "Student events use a lot of paper, plastic and power. NUSSU worked with the NUS Office of Student Affairs on a guide that helps student groups plan greener events.",
        chips: ["Event guide", "Checklist", "Project directors"],
        actions: [
          { label: "Read the guide", href: GUIDE_URL },
          { label: "See funding", href: "/funding", variant: "outlineLight" },
        ],
        image: PHOTOS.treePlanting,
      }}
      facts={[
        { icon: Lightbulb, label: "Guide", value: "NUS Sustainability Guide for Student-Led Events" },
        { icon: Building2, label: "Made with", value: "NUS Office of Student Affairs" },
        { icon: Map, label: "Fits", value: "Campus Sustainability Roadmap 2030" },
        { icon: ClipboardCheck, label: "Includes", value: "A checklist for project directors" },
      ]}
      faq={faq}
      sources={[
        { label: "NUSSU About, President's message", href: "https://nussu.net/about" },
        { label: "NUS Sustainability Guide for Student-Led Events", href: GUIDE_URL },
      ]}
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "NUS Sustainability Guide for Student-Led Events",
          description:
            "What the NUS Sustainability Guide for Student-Led Events offers student groups, and how to use it.",
          mainEntityOfPage: `${SITE_URL}${PATH}`,
          author: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL },
          publisher: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL },
        },
      ]}
      related={[
        { label: "Funding", href: "/funding", text: "Council Funding, Space Credits and software licences." },
        { label: "Clubs", href: "/clubs", text: "Find a club and the events it runs." },
        { label: "Student support", href: "/student-support" },
        { label: "Resources", href: "/resources" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Plan an event",
        text: "Funding for student-led initiatives is on the Funding page.",
        primary: { label: "See funding", href: "/funding" },
        secondary: { label: "All resources", href: "/resources" },
        image: PHOTOS.campusSign,
      }}
    >
      <Block id="the-guide">
        <Split
          image={PHOTOS.treePlanting2}
          title="The guide"
          actions={[{ label: "Read the guide", href: GUIDE_URL }]}
        >
          <p>
            The NUS Sustainability Guide for Student-Led Events is described by NUSSU as the first university-wide, comprehensive
            resource of its kind for student organisations.
          </p>
        </Split>
      </Block>

      <Block id="background" title="Background" tone="tint">
        <Timeline
          items={[
            {
              label: "Mid-2025",
              title: "Conversations",
              text: "The guide follows conversations between NUSSU and the NUS Office of Student Affairs.",
            },
            {
              label: "2030",
              title: "Campus Sustainability Roadmap",
              text: "The guide fits the Campus Sustainability Roadmap 2030.",
            },
          ]}
        />
      </Block>

      <Block id="what-it-offers" title="What it offers">
        <FeatureGrid
          columns={2}
          items={[
            { icon: Lightbulb, title: "Practical tips", text: "Tips on sustainable event planning." },
            {
              icon: ClipboardCheck,
              title: "A checklist",
              text: "An actionable checklist for project directors to track how sustainable an event is.",
            },
          ]}
        />
      </Block>

      <Block id="audience" tone="tint">
        <Split
          reverse
          image={PHOTOS.natureWalk}
          title="Audience"
          chips={[{ label: "Project directors", tone: "orange", icon: Users }]}
          points={[
            "Project directors and committees of student groups.",
            "If your club runs a float, a camp or a fair, the checklist applies.",
          ]}
          actions={[{ label: "Find your club", href: "/clubs" }]}
        />
      </Block>

      <Block id="related-funds" title="Related funds">
        <Callout
          tone="info"
          icon={HandCoins}
          title="Running an event costs money as well as materials"
          action={{ label: "See Funding", href: "/funding", variant: "outline" }}
        >
          NUSSU&rsquo;s <Link href="/funding">Funding</Link> schemes support student-led initiatives, and you can use the checklist
          while you plan the budget.
        </Callout>
      </Block>
    </GuidePage>
  );
}
