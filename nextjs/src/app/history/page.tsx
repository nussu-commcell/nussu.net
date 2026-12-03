import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { Breadcrumbs, JsonLd, PageIntro, Prose, RelatedLinks, Section, breadcrumbSchema } from "@/components/ds";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { UPDATED, pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Bullets, Paras } from "@/components/pages/about/rich";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = "/history";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "History" }];
const DESCRIPTION = "From the University of Malaya Students' Union in 1949 to NUSSU: RAG & Flag, orientation and the 2025 reopening of Yusof Ishak House.";

export const metadata: Metadata = pageMetadata({
  title: titleFor("History"),
  description: DESCRIPTION,
  path: PATH,
  ogTitle: "NUSSU History",
  section: "About",
});

const sources = [
  "NUSSU's own explainer of its work and structure: [Instagram @mynussu, 8 August 2026](https://www.instagram.com/p/Dbxs9_bCby-/)",
  "University of Malaya formation date: [New Straits Times](https://www.pressreader.com/malaysia/new-straits-times/20180829/282823602044214) and [NLB BiblioAsia](https://biblioasia.nlb.gov.sg/vol-22/issue-1/apr-jun-2026/the-university-of-malaya-in-singapore)",
  "First secretary-general of UMSU: [James Puthucheary](https://www.jamesputhucheary.org/1949-2/)",
  "Early years: [Yeo Kim Wah, Student Politics in University of Malaya, 1949-51](https://www.cambridge.org/core/journals/journal-of-southeast-asian-studies/article/student-politics-in-university-of-malaya-194951/5034ADFD9E27572BF7214B62AB4849B6)",
  "Names and the 1957 welfare week: [NUSSU Rag and Flag on Wikipedia](https://en.wikipedia.org/wiki/NUSSU_Rag_and_Flag)",
  "Orientation: [NUS Office of Student Affairs, orientation history](https://osa.nus.edu.sg/freshman-orientation-programme/history/) and [NUSSU RAG & Flag](https://osa.nus.edu.sg/event/nussu-rag-and-flag/)",
  "NUS formed in 1980: [NUS About](https://nus.edu.sg/about) and [NUS Bulletin](https://www.nus.edu.sg/nusbulletin/ay202324/general-information/about-nus/)",
  "University of Singapore in 1962: [NUS, Founded by the community](https://nus.edu.sg/about/founded-by-the-community). Nanyang University's last convocation: [NUS FASS](https://fass.nus.edu.sg/srn/2022/08/30/30972/)",
  "RAG & Flag totals: [NUS News, 2022](https://news.nus.edu.sg/colour-and-carnival-energy-nussu-rag--flag-day-returns-in-person-after-a-three-year-hiatus/), [2024](https://news.nus.edu.sg/nus-students-raise-more-than-s212000-for-charities-through-nussu-rag--flag-2024/), [2025](https://news.nus.edu.sg/nus-students-raise-close-to-s260000-for-charities-through-nussu-rag--flag-2025/) and [2026](https://news.nus.edu.sg/nus-students-raise-over-s330000-to-uplift-communities-through-the-68th-rag--flag-day/)",
  "Second female President: [NUS News](https://news.nus.edu.sg/nus-students-union-elects-second-female-president/)",
  "Yusof Ishak House reopening: [NUS News](https://news.nus.edu.sg/yusof-ishak-house-reopens-as-the-epicentre-of-student-life-at-nus/) and [YIH reopening](/yih-reopening)",
];

export default function HistoryPage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "NUSSU History",
    description: DESCRIPTION,
    dateModified: UPDATED,
    mainEntityOfPage: `${SITE_URL}${PATH}`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH), article]} />

      <PageIntro
        variant="article"
        eyebrow="About"
        title="NUSSU History"
        lead="A student union for a new university, a charity week that became orientation, and a reopened home."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="1949" top="none">
        <Prose>
          <Paras
            items={[
              "The NUS Students' Union traces its roots to 1949, the year the University of Malaya began in Singapore. The University came into being on 8 October 1949, from the merger of the King Edward VII College of Medicine (founded 1905) and Raffles College (founded 1928).",
              "Students formed the University of Malaya Students' Union (UMSU) at once. James Puthucheary was named its first secretary-general on 22 November 1949. Historians have studied the union's early years, for example in Yeo Kim Wah's paper on student politics in the University of Malaya from 1949 to 1951.",
              "NUSSU's [About page](/about) shows \"Since 1949\". Counting from the University of Malaya's opening, the union has 77 years of history in 2026. NUS has a longer story of its own, and this page follows the students' union only.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Name changes">
        <Prose>
          <p>The students’ union has carried three names, following the university.</p>
          <ol>
            <li>University of Malaya Students’ Union.</li>
            <li>University of Singapore Students’ Union.</li>
            <li>National University of Singapore Students’ Union (NUSSU).</li>
          </ol>
          <p>
            The Singapore division of the University of Malaya became the autonomous University of Singapore on 1 January 1962. NUS was formed on 8 August 1980,
            when the University of Singapore merged with Nanyang University. Nanyang University held its last convocation on 16 August 1980.
          </p>
        </Prose>
      </Section>

      <Section name="RAG & Flag">
        <Prose>
          <Paras
            items={[
              "In 1957 the 9th Student Union Executive Committee, led by President Frederick Samuel, planned the first Students' Welfare Week for November 1957. The patron was Tunku Abdul Rahman, then Prime Minister of the Federation of Malaya. The week included a forum on the student's role in society, a blood donation campaign, a mega concert, a Flag Day and a procession of floats through the city. Flag Day proceeds went to the Singapore Association for the Deaf and Dumb, the Marymount Vocational School for Girls and a Johor project for children.",
              "That grew into NUSSU RAG & Flag, started in 1958 or 1959 depending on the source, and described by NUS as an annual signature orientation event since 1958. It supports the Community Chest. The project split into two events, Flag and Rag, in the 1980s. Rag Day stayed on campus from the 1980s, and in 2007 the Rag procession returned to the city.",
              "In recent years the totals have grown. RAG & Flag raised close to S$230,000 in 2022, when it returned in person after a three-year hiatus, more than S$212,000 in 2024, close to S$260,000 in 2025 and more than S$330,000 in 2026, the 68th edition. Over 17 years it has raised over S$5.2 million.",
              "Read about the event today on the [RAG & Flag page](/work/rag-flag).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Orientation">
        <Prose>
          <Paras
            items={[
              "Orientation at NUS grew out of RAG & Flag. Through the 1960s to the 1980s, orientation settled around July and August to match the start of Semester 1, and RAG & Flag became a spectacle across the Kent Ridge campus.",
              "From the 1990s, faculty and hostel camps remained central, and NUSSU and the University introduced the showcases of campus life that became today's Student Life Fair. The fair typically gathers more than 200 student organisations.",
              "Today the Freshman Orientation Programme is led by NUSSU with support from the NUS Office of Student Affairs. See the [freshman guide](/freshman-guide).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Milestones">
        <Prose>
          <Bullets
            items={[
              "1962. The University of Singapore becomes autonomous, on 1 January.",
              "1980. NUS is formed on 8 August, from the University of Singapore and Nanyang University.",
              "2007. The Rag procession returns to the city.",
              "2022. RAG & Flag returns in person after a three-year hiatus, raising close to S$230,000.",
              "2020. NUS reports that its students' union elected a second female President.",
              "2025. On 15 October, Yusof Ishak House reopens after a three-year rejuvenation, and NUSSU is based there. NUSSU marks the day with a history exhibit, \"Blueprints of the Union: The People, The Moments, Our Legacy\", that traces the Union's milestones, faces and defining moments through the decades. See the [YIH reopening](/yih-reopening).",
              "2026. The 47th NUSSU Executive Committee led RAG & Flag, Union Camp, Student Life Fair and Supernova. RAG & Flag raises more than S$330,000, which qualified for the SG Gives Matching Grant. The 47th term ended after HallowNUS on 30 October 2026, and the 48th Executive Committee has not yet been named.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Terms">
        <Prose>
          <Paras
            items={[
              "Each Executive Committee (Exco) serves a term and sets a vision for it. Huang Ziwei was the 45th President, and the term ended on 30 September 2024 under the visions IncludiNUS and EnrichiNUS. Sean Pang Kai Xiong was the 46th President, with the vision \"For Students, By Students\" and three pillars: Student Welfare, Internships & Career, and Student Life. Stephen Chen Zhi Peng is the 47th President, with the vision \"A Union with You and I\": United, Needs-focused and Inclusive.",
              "The 46th term ran cells for the Presidency, Student Life, Welfare, Communications, Internal affairs, Relations (renamed External by 2025), the Secretariat and Finance, which included NUSSU Venture Enterprise.",
              "Policy wins reported to students include an enhanced S/U option for the AY2025/26 intake, proposed to the University on 28 October 2024, lower minimart prices on essentials (August 2026), wider University Health Scheme cover in exam periods and \"spent records\" for minor disciplinary offences (September 2026).",
              "An Exco is made up of the constitutional position holders, the Exco Representatives elected through each faculty and non-faculty club, co-opted members recruited by application, and the members of NUSSU committees. The Council elects eight of the Exco Representatives to the constitutional positions: President, three Vice Presidents (Internal, External and Student Life), General Secretary, Communications Secretary, Financial Secretary and Student Welfare Secretary. Students at large do not vote. See the [FAQ](/faq) and [Committees](/committees).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Today">
        <Prose>
          <Paras
            items={[
              "NUSSU calls itself a student-run institution that represents over 30,000 full-time NUS undergraduates. In its own words it does three things: Events, through flagship initiatives, student workshops and partnerships; Advocacy, through policy reform, mental health support, campus upgrades, financial management and welfare; and Governance, through oversight of orientation programmes, sponsorship guidelines, financial accountability and disciplinary proceedings.",
              "The NUSSU Council is the top governing authority. It brings together the Executive Committee, the 14 constituent clubs (10 faculty clubs and 4 non-faculty clubs) and the associate bodies from the hostels: six halls, four Houses and five colleges. NUSSU sits in Yusof Ishak House and offers funds and services to students and student groups. See the [About page](/about), [Committees](/committees) and the [FAQ](/faq).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Sources">
        <Prose>
          <Bullets items={sources} />
        </Prose>
      </Section>

      <RelatedLinks
        links={[
          { label: "About NUSSU", href: "/about", text: "What the union does and who leads it." },
          { label: "YIH reopening", href: "/yih-reopening", text: "The 2025 reopening and the history exhibit." },
          { label: "RAG & Flag", href: "/work/rag-flag", text: "The annual charity event, as it runs today." },
          { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "The building NUSSU calls home." },
          { label: "Freshman guide", href: "/freshman-guide", text: "Orientation today, led by NUSSU." },
          { label: "FAQ", href: "/faq", text: "Short answers about NUSSU." },
        ]}
      />
    </Page>
  );
}
