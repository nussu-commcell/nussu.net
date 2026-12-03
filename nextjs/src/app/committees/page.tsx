import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  CardGrid,
  CtaBand,
  EntityCard,
  FaqList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
} from "@/components/ds";
import { committees } from "@/content/committees";
import { SITE_URL } from "@/lib/site";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Bullets, Paras, faqEntries } from "@/components/pages/about/rich";

const PATH = "/committees";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "Committees" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Committees"),
  description: "The NUSSU committees: Student Welfare, Student Life, Business Committee and The Ridge. What each does and how NUS students join.",
  path: PATH,
  ogTitle: "NUSSU Committees",
  section: "About",
});

const faq = faqEntries([
  { q: "Are committees the same as clubs?", a: "No. Constituent clubs belong to a faculty or a theme. Committees belong to NUSSU itself. See [Clubs](/clubs)." },
  {
    q: "How many committees does NUSSU have?",
    a: "The About page lists five: Student Welfare, Student Life, Business Committee, The Ridge, and Videography & Photography. The Videography & Photography Committee is on Instagram at @nussuvpc.",
  },
  { q: "Who leads the committees?", a: "The Executive Committee, led by the President. Names and mailboxes are on the [About page](/about) and change each year." },
  { q: "How do I join one?", a: "Follow the committee on Instagram for its call, and see [Get involved](/get-involved) for every way into NUSSU." },
]);

const cells = [
  "The Welfare Cell plans welfare projects: [NUSSU Student Welfare](/committees/student-welfare).",
  "The Student Life Cell runs the biggest events: [NUSSU Student Life](/committees/student-life).",
  "The External Cell, led by the Vice-President (External), works with sponsors: [NUSSU Business Committee](/committees/bizcom).",
];

export default function CommitteesPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: committees.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${SITE_URL}/committees/${c.slug}`,
    })),
  };
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH), faqSchema(faq), list]} />

      <PageIntro
        eyebrow="About"
        title="NUSSU Committees"
        lead="The students behind the events, welfare projects, sponsor perks and magazine you see across NUS."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="The committees">
        <CardGrid columns={2}>
          {committees.map((c) => (
            <EntityCard
              key={c.slug}
              href={`/committees/${c.slug}`}
              title={c.name}
              text={c.intro.slice(0, c.intro.indexOf(". ") + 1)}
              tag={c.cell}
              mark={c.short}
              image={{ src: `/framer/${c.logo}`, alt: `${c.name} logo` }}
            />
          ))}
        </CardGrid>
        <Prose>
          <p>
            A fifth committee, Videography &amp; Photography, is listed on the About page. Follow it on Instagram at{" "}
            <a href="https://www.instagram.com/nussuvpc/" target="_blank" rel="noopener noreferrer">
              @nussuvpc
            </a>
            .
          </p>
        </Prose>
      </Section>

      <Section name="Cells">
        <Prose>
          <Paras items={["The President’s message on the About page groups the committees into three cells. Committee members are students."]} />
          <Bullets items={cells} />
        </Prose>
      </Section>

      <Section name="Who leads">
        <Prose>
          <Paras
            items={[
              "The 47th Executive Committee has a President, a Vice-President (Internal), a Vice-President (External), a General Secretary, a Financial Secretary, a Communications Secretary, a Student Life Secretary and a Student Welfare Secretary. Names and mailboxes are on the [About page](/about) and change each year.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Join one">
        <Prose>
          <Paras
            items={[
              "The Student Life Cell recruited for Union Camp and Supernova in January 2026 through an application form. Other committees announce through Instagram: @nussuwelfare, @nusstudentlife, @nussubizcom and @nussutheridge. See [Get involved](/get-involved).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} />
      </Section>

      <RelatedLinks
        bottom="none"
        links={[
          { label: "About NUSSU", href: "/about", text: "The Executive Committee, funds and constituent clubs." },
          { label: "Get involved", href: "/get-involved", text: "Every way into NUSSU, from helper roles to committees." },
          { label: "Clubs", href: "/clubs", text: "The 14 constituent clubs of NUSSU." },
          { label: "History", href: "/history", text: "How the students’ union grew from 1949 to today." },
        ]}
      />
      <CtaBand title="Join a committee" text="Find the call for the next term on Instagram and in Get involved." primary={{ label: "Get involved", href: "/get-involved" }} />
    </Page>
  );
}
