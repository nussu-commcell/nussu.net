import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FEEDBACK_URL } from "@/components/shell/data";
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
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Paras, faqEntries } from "@/components/pages/about/rich";

const PATH = "/get-involved";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "Get involved" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Get Involved"),
  description: "Get involved with NUSSU: committees, Union Camp and Supernova, constituent clubs, volunteering, halls and funded student projects.",
  path: PATH,
  ogTitle: "Get Involved",
  section: "About",
});

const ways = [
  {
    href: "/committees",
    title: "Committees",
    mark: "Committees",
    text: "NUSSU's committees take new members each year. The Student Life Cell is recruiting for 2026/27 until 13 December 2026, and BizCom until 10 December 2026. Both work on a rolling basis.",
  },
  {
    href: "/work/union-camp",
    title: "Union Camp",
    mark: "Union Camp",
    text: "One of the largest inter-faculty camps at NUS, held from 11 to 13 July in 2025 and 2026. NUSSU calls for an organising committee and for group leaders, and in 2025 sign-ups closed early because so many freshmen joined.",
  },
  {
    href: "/clubs",
    title: "Clubs",
    mark: "Clubs",
    text: "Every faculty has a constituent club with its own committee, and four more are open to everyone: Sports, Cultural Activities, Community Service and the Political Association.",
  },
  {
    href: "/clubs/community-service",
    title: "Volunteering",
    mark: "Volunteer",
    text: "The Students' Community Service Club runs regular volunteering programmes and special projects. Through RAG & Flag, close to 2,400 students flagged in 2026 for 16 social service agencies.",
  },
  {
    href: "/halls",
    title: "Halls, Houses and colleges",
    mark: "Halls",
    text: "Halls, Houses and colleges run their own committees, camps and games.",
  },
  {
    href: "/funding",
    title: "Run a project",
    mark: "Funding",
    text: "Student groups can apply for Council Funding (up to $1,500) and Space Credits to run their own projects.",
  },
];

const faq = faqEntries([
  { q: "Where do I hear about recruitment?", a: "Each committee announces its calls on Instagram: @nussuwelfare, @nusstudentlife, @nussubizcom, @nussuisr and @nussutheridge. NUSSU's main accounts are @mynussu on Instagram and t.me/nushappenings on Telegram. See [Committees](/committees)." },
  { q: "How do I become an Exco Representative?", a: "Through your faculty club or non-faculty club. Each club runs nominations and elections for its management committee and its NUSSU Exco Rep, usually in August and September. Watch your club's channels, and see [Committees](/committees)." },
  { q: "Who can join NUSSU?", a: "Union membership is for full-time undergraduates under NUS Regulation 9. See the [FAQ](/faq) for how membership works." },
  { q: "Is there a paid role?", a: "Yes. The NUSSU Tourist Taskforce hires Student Associates, a paid role. See the [Campus guide](/campus-guide)." },
  { q: "How do I start my own project?", a: "Student groups can apply for Council Funding and Space Credits. See [Funding](/funding)." },
]);

export default function GetInvolvedPage() {
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH), faqSchema(faq)]} />

      <PageIntro
        eyebrow="About"
        title="Get Involved"
        lead="NUSSU is run by students, and every year it needs more. Here are the ways in."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="Ways in">
        <CardGrid columns={3}>
          {ways.map((w) => (
            <EntityCard key={w.href} href={w.href} title={w.title} text={w.text} mark={w.mark} />
          ))}
        </CardGrid>
      </Section>

      <Section name="Open now" width="narrow">
        <Prose>
          <Paras
            items={[
              "Student Life Cell 26/27 recruitment closes on 13 December 2026 at 23:59. The roles list and the form are on @nusstudentlife on Instagram. BizCom's main committee roles (Secretary-Treasurer, Corporate Partnership Head, Publicity Head and Strategic Relations Head) and its executive roles close on 10 December 2026 at 23:59. Both read applications as they arrive, so apply early.",
              "Other teams have their own windows, most of them in August: ISR (International Students' Relations) and The Ridge, which close at the end of August, and the Student Welfare Cell, whose Exco applications closed on 25 October 2026. See [Committees](/committees).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Exco reps" width="narrow">
        <Prose>
          <Paras
            items={[
              "Each faculty club and non-faculty club sends Exco Representatives to NUSSU. They serve the undergraduates in their portfolio and link their club to the Exco. The elections run through your own club's pages and channels in August and September: the Students' Sports Club, for example, opened nominations for its management committee and for its NUSSU Exco Rep together on 12 August 2026.",
              "NUSSU holds a Sharing Session & Coffee Chat each August to explain the roles and how the elections work. The 2026 session was on 12 August in Yusof Ishak House. See [Clubs](/clubs) for the 14 constituent clubs.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Paid role" width="narrow">
        <Prose>
          <Paras
            items={[
              "NUSSU also hires Student Associates for its Tourist Taskforce, a paid role at $20 an hour. In January 2025, 40 were deployed for 1,082 hours, and 52 were recruited. They manage crowd flow at busy food courts, bus stops and shuttle buses, check passes at restricted areas and talk to private tour groups about campus policies. NUSSU hired again in June and July 2025. See the [Campus guide](/campus-guide) for the visitor rules.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Contact">
        <Prose>
          <Paras items={["Write to the relevant secretary on the [About page](/about), or use the [feedback form](" + FEEDBACK_URL + ")."]} />
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} />
      </Section>

      <RelatedLinks
        bottom="none"
        links={[
          { label: "Committees", href: "/committees", text: "What each NUSSU committee does." },
          { label: "Student Life Fair", href: "/work/student-life-fair", text: "Meet student organisations in person." },
          { label: "About NUSSU", href: "/about", text: "Roles, funds and constituent clubs." },
          { label: "Freshman guide", href: "/freshman-guide", text: "Orientation and your first weeks." },
        ]}
      />
      <CtaBand title="See the committees" primary={{ label: "Committees", href: "/committees" }} />
    </Page>
  );
}
