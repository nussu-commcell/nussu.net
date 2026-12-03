import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
  CardGrid,
  CtaBand,
  EntityCard,
  FaqList,
  InfoList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
  type FaqEntry,
} from "@/components/ds";

/** Kit demo: every component of src/components/ds with sample content. Not linked, not in the sitemap, noindex. */
export const metadata: Metadata = {
  title: "Design kit demo",
  description: "Internal page that shows the NUSSU design kit components.",
  robots: { index: false, follow: false },
};

const crumbs = [{ label: "Home", href: "/" }, { label: "Design system", href: "/ds-demo" }, { label: "Kit demo" }];

const faq: FaqEntry[] = [
  {
    q: "What is the kit for?",
    a: "It holds the page building blocks of nussu.net, so new guides use the same type, spacing and motion as the existing pages.",
  },
  {
    q: "Can an answer hold a link?",
    a: (
      <p>
        Yes. Pass elements instead of a string, and add <code>text</code> for the FAQ schema. Here is a link to the{" "}
        <a href="/about">About page</a>.
      </p>
    ),
    text: "Yes. Pass elements instead of a string, and add text for the FAQ schema.",
  },
  {
    q: "Are closed answers in the page source?",
    a: "Yes. They are closed by height and hidden from keyboard focus, but the text stays in the HTML.",
  },
];

export default function DsDemoPage() {
  return (
    <Page laptop>
      <JsonLd data={[breadcrumbSchema(crumbs, "/ds-demo"), faqSchema(faq)]} />

      <PageIntro
        eyebrow="Kit"
        title="Design kit"
        lead="Every building block for new pages, shown with sample content."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href="#prose" arrow>
              See the kit
            </Button>
            <Button href="/about" variant="outline">
              About NUSSU
            </Button>
          </>
        }
      />

      <Section id="prose" name="Prose">
        <Prose>
          <h2>Heading two</h2>
          <p>
            Body copy is Manrope at 20px with a 180% line height, 16px on phones. It reads the way the Work pages do, and a link such as{" "}
            <a href="/campus-life">Campus Life</a> turns orange when you hover over it.
          </p>
          <h3>Heading three</h3>
          <p>
            Lists use the same size. Bold text is <strong>weight 700</strong>.
          </p>
          <ul>
            <li>Constituent clubs, one for each faculty</li>
            <li>Halls and residential colleges</li>
            <li>NUSSU committees and events</li>
          </ul>
          <ol>
            <li>Pick the guide that matches your question</li>
            <li>Read the short answer first</li>
            <li>Follow the link for the official source</li>
          </ol>
          <blockquote>
            <p>A quote is set in the item title size with a thin orange rule on its left.</p>
          </blockquote>
          <h4>Heading four</h4>
          <table>
            <thead>
              <tr>
                <th>Term</th>
                <th>Starts</th>
                <th>Ends</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sample one</td>
                <td>Week 1</td>
                <td>Week 13</td>
              </tr>
              <tr>
                <td>Sample two</td>
                <td>Week 14</td>
                <td>Week 17</td>
              </tr>
            </tbody>
          </table>
        </Prose>
      </Section>

      <PageIntro
        variant="article"
        eyebrow="Updated 3 December 2026"
        title="Article intro"
        badge="Guide"
      />

      <Section name="Info">
        <InfoList
          items={[
            { label: "Type", value: "Constituent club" },
            { label: "Location", value: "Yusof Ishak House" },
            { label: "Members", value: "Undergraduates" },
            { label: "Contact", value: <a href="mailto:hello@example.com">hello@example.com</a> },
          ]}
        />
      </Section>

      <Section name="Cards">
        <CardGrid columns={3}>
          <EntityCard
            href="/work/supernova"
            title="Supernova"
            text="The yearly music festival on UTown Green."
            tag="Event"
            image={{ src: "/framer/xDi3pMODivzxZ8ZFqN9jcIv1w.png", alt: "Supernova poster" }}
          />
          <EntityCard
            href="/work/student-life-fair"
            title="Student Life Fair"
            text="Booths from clubs and societies in the first weeks of term."
            tag="Event"
            image={{ src: "/framer/G0k3fT6rtPqZruG1qiSPW2dxODk.png", alt: "Student Life Fair artwork" }}
          />
          <EntityCard href="/about" title="Business Club" text="A card without a photo shows the short name on a blue tile." tag="Constituent club" mark="BizCom" />
          <EntityCard
            href="/work/exam-welfare-pack"
            title="Exam Welfare Pack"
            text="Snacks and supplies before finals."
            tag="Welfare"
            image={{ src: "/framer/EyED9Aho2BHaF2F7397gVxZ2DFY.jpg", alt: "Exam welfare packs" }}
          />
          <EntityCard
            href="/work/union-camp"
            title="Union Camp"
            text="The orientation camp run by NUSSU."
            tag="Event"
            image={{ src: "/framer/MZAMRPXSYtzcG9twaPw6PTvalfw.jpg", alt: "Union Camp group" }}
          />
          <EntityCard href="/campus-life" title="Campus Life" text="Find events and organisations." tag="Guide" mark="CL" />
        </CardGrid>
      </Section>

      <Section name="FAQ">
        <FaqList items={faq} openFirst />
      </Section>

      <Section name="Buttons">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", width: "100%" }}>
          <Button href="/about">Solid</Button>
          <Button href="/about" variant="outline">
            Outline
          </Button>
          <Button href="/about" arrow>
            With arrow
          </Button>
        </div>
      </Section>

      <RelatedLinks
        links={[
          { label: "About", href: "/about", text: "Who NUSSU is" },
          { label: "Campus Life", href: "/campus-life", text: "Events and organisations" },
          { label: "Resources", href: "/resources", text: "Guides and forms" },
        ]}
      />

      <CtaBand
        eyebrow="Contact"
        title="Questions about NUSSU? Send us a message."
        text="The team sits on Level 4 of Yusof Ishak House."
        primary={{ label: "Feedback form", href: "https://forms.office.com/" }}
        secondary={{ label: "About NUSSU", href: "/about" }}
      />
    </Page>
  );
}
