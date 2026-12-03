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
  description: "The NUSSU committees and units: Student Welfare, Student Life, BizCom, The Ridge, ISR, commIT and more. What each does and how NUS students join.",
  path: PATH,
  ogTitle: "NUSSU Committees",
  section: "About",
});

const faq = faqEntries([
  { q: "Are committees the same as clubs?", a: "No. Constituent clubs belong to a faculty or a theme. Committees belong to NUSSU itself. See [Clubs](/clubs)." },
  {
    q: "How many committees does NUSSU have?",
    a: "The About page lists five: Student Welfare, Student Life, Business Committee, The Ridge, and Videography & Photography. The Videography & Photography Committee is on Instagram at @nussuvpc. NUSSU has also confirmed six units: International Students' Relations, commIT, ARCEU, the Global Relations Unit, Venture Enterprise and Special Projects.",
  },
  {
    q: "How is the Executive Committee chosen?",
    a: "Within the Union, not by a vote of all students. Each faculty club and non-faculty club runs elections for its own management committee and for its NUSSU Exco Representative. The Council then elects eight of the Exco Representatives to the constitutional positions. Exco members also include co-opted students recruited by application and the members of NUSSU committees. Students at large do not vote. See [Clubs](/clubs).",
  },
  { q: "Who leads the committees?", a: "The Executive Committee, led by the President. Names and mailboxes are on the [About page](/about) and change each year. The Communications Director oversees The Ridge and the Videography & Photography Committee." },
  { q: "How do I join one?", a: "Follow the committee on Instagram for its call, and see [Get involved](/get-involved) for every way into NUSSU." },
]);

const cells = [
  "The Student Welfare Cell plans welfare projects: [NUSSU Student Welfare](/committees/student-welfare).",
  "The Student Life Cell runs the biggest events: [NUSSU Student Life](/committees/student-life) and [Special Projects](/committees/special-projects).",
  "The External Cell, led by the Vice-President (External), works with sponsors and partners: [NUSSU Business Committee](/committees/bizcom), [ARCEU](/committees/arceu) and the [Global Relations Unit](/committees/global-relations).",
  "The Internal, Secretariat, Financial and Comms cells support the Union's own work. The Communications Director oversees [The Ridge](/committees/the-ridge) and the Videography & Photography Committee.",
];

const positions = [
  "President",
  "Vice President (Internal)",
  "Vice President (External)",
  "Vice President (Student Life)",
  "General Secretary",
  "Communications Secretary",
  "Financial Secretary",
  "Student Welfare Secretary",
];

const committeeList = committees.filter((c) => c.kind === "NUSSU committee");
const unitList = committees.filter((c) => c.kind === "NUSSU unit");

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
        lead="The students behind the events, welfare projects, sponsor perks, magazine and student programmes you see across NUS."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="The committees">
        <CardGrid columns={2}>
          {committeeList.map((c) => (
            <EntityCard
              key={c.slug}
              href={`/committees/${c.slug}`}
              title={c.name}
              text={c.intro.slice(0, c.intro.indexOf(". ") + 1)}
              tag={c.cell ?? "NUSSU committee"}
              mark={c.short}
              image={c.logo ? { src: `/framer/${c.logo}`, alt: `${c.name} logo` } : undefined}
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

      <Section name="Units">
        <CardGrid columns={2}>
          {unitList.map((c) => (
            <EntityCard
              key={c.slug}
              href={`/committees/${c.slug}`}
              title={c.name}
              text={c.intro.slice(0, c.intro.indexOf(". ") + 1)}
              tag={c.cell ?? "NUSSU unit"}
              mark={c.short}
            />
          ))}
        </CardGrid>
        <Prose>
          <p>NUSSU Communications has confirmed these six units as part of the Union. They run their own programmes alongside the committees.</p>
        </Prose>
      </Section>

      <Section name="Council" width="narrow">
        <Prose>
          <Paras
            items={[
              "NUSSU is a student-run institution that represents over 30,000 full-time NUS undergraduates. It takes the student voice to the University Administration on university-related matters, and says its work falls into three parts: Events, Advocacy and Governance.",
              "The NUSSU Council is the Union's top governing authority. It is made up of representatives of the NUSSU Executive Committee (Exco) and the 14 constituent clubs, and it works with the associate bodies from the hostels. Each club is overseen by a management committee. The club's President and up to three other committee members serve as Council Representatives. See [Clubs](/clubs).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Cells">
        <Prose>
          <Paras
            items={[
              "The 47th Council is organised into seven cells: Internal, External, Student Life, Student Welfare, Secretariat, Financial and Comms. Committee members are students. The committees and units sit in them like this.",
            ]}
          />
          <Bullets items={cells} />
        </Prose>
      </Section>

      <Section name="Who leads">
        <Prose>
          <Paras
            items={[
              "Eight Exco Representatives are elected by the Council to the constitutional positions. They are the President, the Vice Presidents for Internal, External and Student Life, the General Secretary, the Communications Secretary, the Financial Secretary and the Student Welfare Secretary. Names and mailboxes are on the [About page](/about) and change each year. The About page lists the Student Life office as Student Life Secretary.",
              "Every other Exco Representative serves the undergraduates in their portfolio, and acts as the link between their constituent club and NUSSU Exco. BizCom sits under the External Cell.",
            ]}
          />
          <Bullets items={positions} />
        </Prose>
      </Section>

      <Section name="Elections">
        <Prose>
          <Paras
            items={[
              "Exco Representatives are chosen through the faculty clubs and the non-faculty clubs, not by a vote of all students. In August 2026 NUSSU told students to look at their club pages for the Exco Representative elections. A club such as the Students' Sports Club opened nominations for its management committee and for its NUSSU Exco Rep at the same time, with separate forms and a Welcome Tea, then ran a second round and co-option days in September. Beyond the elected representatives, the Exco includes co-opted students recruited by application and the members of NUSSU committees.",
              "NUSSU held a Sharing Session & Coffee Chat in Yusof Ishak House on 12 August 2026 to explain the roles and how the elections work.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Join one">
        <Prose>
          <Paras
            items={[
              "The Student Life Cell is recruiting for 2026/27 until 13 December 2026, on a rolling basis, and BizCom until 10 December 2026. Other committees announce through Instagram: @nussuwelfare, @nusstudentlife, @nussubizcom, @nussuisr and @nussutheridge. ISR recruits each August and The Ridge in August as well. The official channels are @mynussu on Instagram and t.me/nushappenings on Telegram. See [Get involved](/get-involved).",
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
