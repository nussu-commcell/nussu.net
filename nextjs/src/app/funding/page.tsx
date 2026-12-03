import { ResourceGuide } from "@/components/pages/resources/ResourceGuide";
import { resourceMetadata } from "@/components/pages/resources/meta";
import { Prose, Section, type FaqEntry } from "@/components/ds";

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

export default function FundingPage() {
  return (
    <ResourceGuide
      path={PATH}
      label="Funding"
      lead="NUSSU funds and supports student projects. If you lead a club or want to run an event for NUS students, start here."
      faq={faq}
      sources={[
        {
          label: "NUSSU About, President's message of 19 January 2026",
          href: "https://nussu.net/about",
        },
        { label: "NUSSU Resources", href: "https://nussu.net/resources" },
        {
          label: "NUSSU Adobe Licensing Scheme",
          href: "https://nusu.sharepoint.com/sites/NUSSUnet/SitePages/Adobe-Licensing-Scheme.aspx",
        },
        {
          label: "NUS Sustainability Guide for Student-Led Events",
          href: "https://nus.edu/sustainability-guide",
        },
      ]}
      related={[
        {
          label: "Student support",
          href: "/student-support",
          text: "Financial aid, health, counselling and safety.",
        },
        {
          label: "Welfare",
          href: "/welfare",
          text: "The Resilience Fund and welfare projects.",
        },
        {
          label: "Sustainability",
          href: "/sustainability",
          text: "A guide and checklist for greener student events.",
        },
        { label: "Clubs", href: "/clubs" },
        { label: "About NUSSU", href: "/about" },
      ]}
      cta={{
        title: "Find the forms",
        text: "The forms and terms for every NUSSU fund are on the Resources page.",
        primary: { label: "Open Resources", href: "/resources" },
        secondary: { label: "About NUSSU", href: "/about" },
      }}
    >
      <Section name="Council Funding">
        <Prose>
          <p>
            Council Funding offers up to $1,500 for student-led initiatives that
            benefit the NUS community at large. NUSSU says its partnership with
            NUSOne this year allows it to support more student projects.
            Applications for the 2026 edition were open until 31 August 2026.
          </p>
        </Prose>
      </Section>

      <Section name="Space Credits">
        <Prose>
          <p>
            The Space Credits Fund, run with the Office of the Provost, eases
            the cost of booking venues in school compounds for approved
            activities of registered student groups. Applications for the 2026
            edition were open until 31 August 2026.
          </p>
        </Prose>
      </Section>

      <Section name="Amounts">
        <Prose>
          <ul>
            <li>Students&rsquo; Fund: awards of $300 to $1,000. NUSSU gave $90,000 to 226 students in the 45th term and pledged up to $100,000 in the 46th. The per capita income limit rose from $1,000 to $1,100 in April 2025. Applications for AY2025/26 ran from 26 March to 26 April 2026, with tiers based on academic record, extracurricular contribution and need.</li>
            <li>Resilience Fund: up to $400 for online course certifications. More than 30 students received about $10,000 in the 47th term.</li>
            <li>Canva: 50 or more Canva Business licences for constituent club leaders from AY2026/27.</li>
          </ul>
          <p>The windows differ a little each year, so NUSSU confirms each one every term.</p>
        </Prose>
      </Section>

      <Section name="Zoom Premium">
        <Prose>
          <p>
            The NUSSU Licensed Zoom Accounts for NUS Student Leaders Scheme
            gives key appointment holders of student groups access to Zoom
            Premium.
          </p>
        </Prose>
      </Section>

      <Section name="Adobe">
        <Prose>
          <p>
            The NUSSU Adobe Creative Cloud scheme gives NUS students access to
            the Adobe suite. Student leaders of registered groups can apply for
            a semester-long licence. All other undergraduates can apply for a
            maximum of two months. Details are on the{" "}
            <a
              href="https://nusu.sharepoint.com/sites/NUSSUnet/SitePages/Adobe-Licensing-Scheme.aspx"
              target="_blank"
              rel="noopener"
            >
              Adobe Licensing Scheme page
            </a>
            .
          </p>
        </Prose>
      </Section>

      <Section name="Sustainability">
        <Prose>
          <p>
            NUS and NUSSU published a guide for student-led events with a
            checklist. See <a href="/sustainability">Sustainability</a>.
          </p>
        </Prose>
      </Section>

      <Section name="How to apply">
        <Prose>
          <p>NUSSU has confirmed that the funds run again in AY2026/27 at the same times of year: the Resilience Fund opens in early February, and Council Funding and Space Credits stay open until 31 August.</p>
          <p>
            Applications run through the forms linked on the{" "}
            <a href="/resources">Resources page</a>. Read each scheme&rsquo;s
            terms first, and check the dates, because they reset every academic
            year. For other kinds of help, see{" "}
            <a href="/student-support">Student Support</a>.
          </p>
        </Prose>
      </Section>
    </ResourceGuide>
  );
}
