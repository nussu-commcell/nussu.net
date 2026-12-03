import Link from "next/link";
import { ResourceGuide } from "@/components/pages/resources/ResourceGuide";
import { resourceMetadata } from "@/components/pages/resources/meta";
import { SITE_URL } from "@/lib/site";
import { Button, Prose, Section, type FaqEntry } from "@/components/ds";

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
    <ResourceGuide
      path={PATH}
      label="Sustainability"
      lead="Student events use a lot of paper, plastic and power. NUSSU worked with the NUS Office of Student Affairs on a guide that helps student groups plan greener events."
      faq={faq}
      sources={[
        {
          label: "NUSSU About, President's message",
          href: "https://nussu.net/about",
        },
        {
          label: "NUS Sustainability Guide for Student-Led Events",
          href: GUIDE_URL,
        },
      ]}
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "NUS Sustainability Guide for Student-Led Events",
          description:
            "What the NUS Sustainability Guide for Student-Led Events offers student groups, and how to use it.",
          mainEntityOfPage: `${SITE_URL}${PATH}`,
          author: {
            "@type": "Organization",
            name: "NUS Students' Union (NUSSU)",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "NUS Students' Union (NUSSU)",
            url: SITE_URL,
          },
        },
      ]}
      related={[
        {
          label: "Funding",
          href: "/funding",
          text: "Council Funding, Space Credits and software licences.",
        },
        {
          label: "Clubs",
          href: "/clubs",
          text: "Find a club and the events it runs.",
        },
        { label: "Student support", href: "/student-support" },
        { label: "Resources", href: "/resources" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Plan an event",
        text: "Funding for student-led initiatives is on the Funding page.",
        primary: { label: "See funding", href: "/funding" },
        secondary: { label: "All resources", href: "/resources" },
      }}
    >
      <Section name="The guide">
        <Prose>
          <p>
            The NUS Sustainability Guide for Student-Led Events is described by
            NUSSU as the first university-wide, comprehensive resource of its
            kind for student organisations. It follows conversations between
            NUSSU and the NUS Office of Student Affairs in mid-2025, and fits
            the Campus Sustainability Roadmap 2030.
          </p>
          <p>
            It offers practical tips on sustainable event planning and an
            actionable checklist for project directors to track how sustainable
            an event is.
          </p>
        </Prose>
        <div>
          <Button href={GUIDE_URL} arrow>
            Read the guide
          </Button>
        </div>
      </Section>

      <Section name="Audience">
        <Prose>
          <p>
            Project directors and committees of student groups. If your club
            runs a float, a camp or a fair, the checklist applies. See{" "}
            <Link href="/clubs">Clubs</Link> to find yours.
          </p>
        </Prose>
      </Section>

      <Section name="Related funds">
        <Prose>
          <p>
            Running an event costs money as well as materials. NUSSU&rsquo;s{" "}
            <a href="/funding">Funding</a> schemes support student-led
            initiatives, and you can use the checklist while you plan the
            budget.
          </p>
        </Prose>
      </Section>
    </ResourceGuide>
  );
}
