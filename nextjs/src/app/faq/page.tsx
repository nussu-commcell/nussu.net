import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { ADDRESS } from "@/components/shell/data";
import { Breadcrumbs, FaqList, JsonLd, PageIntro, RelatedLinks, Section, breadcrumbSchema, faqSchema, type FaqEntry } from "@/components/ds";
import { ABOUT_CRUMB, HOME_CRUMB, roleLink } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { faqEntries, type Qa } from "@/components/pages/about/rich";

const PATH = "/faq";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "FAQ" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("FAQ"),
  description: "Answers on NUSSU membership, the Council, funds, events and how to get help from the NUS Students' Union.",
  path: PATH,
  ogTitle: "NUSSU FAQ",
  section: "About",
});

const groups: { name: string; items: Qa[] }[] = [
  {
    name: "About",
    items: [
      {
        q: "What is NUSSU?",
        a: "NUSSU is the National University of Singapore Students' Union. It is a student-run organisation that represents NUS undergraduates and organises student life on campus. NUSSU describes itself as autonomous from the university administration in operations and budget, and as the bridge between students and the University's senior management.",
      },
      {
        q: "What does NUSSU do?",
        a: "It runs the flagship events of NUS: RAG & Flag, Union Camp, Student Life Fair and Supernova. It runs welfare projects such as the Exam Welfare Pack and the Freshman Welfare Gift. It offers funds to students and student groups, and it speaks for students to the University. See the [About page](/about).",
      },
      {
        q: "What are NUSSU's vision and mission?",
        a: "Vision: to be a representative and inclusive institution advocating NUS students' interests. Mission: to foster receptive and engaging platforms promoting students' interests, bridging perspectives and nurturing global leaders of change.",
      },
      { q: "Where is NUSSU?", a: `${ADDRESS}. See [Yusof Ishak House](/yusof-ishak-house).` },
      {
        q: "How old is NUSSU?",
        a: "The site says \"Since 1949\", when the University of Malaya Students' Union began, so it counts 77 years in 2026. The union has since been the University of Singapore Students' Union and, today, NUSSU. See the [History](/history).",
      },
    ],
  },
  {
    name: "Membership",
    items: [
      {
        q: "Am I a NUSSU member?",
        a: "If you are a registered full-time undergraduate at NUS, yes. Membership is compulsory under NUS Regulation 9. Postgraduate students are not members.",
      },
      {
        q: "Which club am I in?",
        a: "You belong to the constituent club for your faculty, for example the Students' Business Club or the Students' Computing Club. NUSSU has 14 constituent clubs. See [Clubs](/clubs).",
      },
      {
        q: "Can I stay a member after graduating?",
        a: "The Regulation allows a student who has just graduated to stay a member until the next Council election, at the President's discretion. Postgraduate students are not members.",
      },
    ],
  },
  {
    name: "Council",
    items: [
      {
        q: "How is NUSSU run?",
        a: "By the Union Council. It includes representatives elected by each constituent club and an Executive Committee led by the President. Each constituent club has an elected management committee.",
      },
      {
        q: "Who is on the Executive Committee?",
        a: "The 47th Executive Committee has a President, two Vice-Presidents (Internal and External), a General Secretary, a Financial Secretary, a Communications Secretary, a Student Life Secretary and a Student Welfare Secretary. Names and mailboxes are on the [About page](/about).",
      },
      {
        q: "How is the Executive Committee chosen?",
        a: "Within the Union, not by a vote of all students. Constitutional office holders are elected by the Union Council, which is made up of representatives of the constituent clubs. An Exco is made up of the constitutional position holders, the Exco representatives elected by each faculty and non-faculty club, co-opted members recruited by application, and the members of NUSSU committees. Elections for student representative roles run from August to September, with nominations through the clubs. Students at large do not vote.",
      },
      {
        q: "Who are the halls, Houses and colleges in NUSSU?",
        a: "Six halls, four Houses and five residential colleges are associate bodies. See [Halls](/halls), [Houses](/houses) and [Colleges](/colleges).",
      },
      { q: "Can NUSSU talk about politics?", a: "Under NUS Statute 5, only the Students' Political Association may make pronouncements on political matters." },
      {
        q: "Does NUS control NUSSU?",
        a: "NUSSU runs its own activities. Under NUS Regulation 9, its budget is approved each year by the Dean of Students and its funds are held by the University. The Union's constitutions and key rules need the written approval of the NUS Board of Trustees.",
      },
      {
        q: "Can students stand for election?",
        a: "Members can stand for the Council or Executive Committee unless they are under academic warning or probation, or have been found guilty of a disciplinary offence.",
      },
    ],
  },
  {
    name: "Funds",
    items: [
      {
        q: "What funds does NUSSU offer?",
        a: "In 2026: the Students' Resilience Fund (up to $400 for online course certifications), Council Funding (up to $1,500 for student-led initiatives) and the Space Credits Fund (venue booking support for registered student groups). NUSSU also offers Zoom Premium and Adobe Creative Cloud licences. See [Student Support](/student-support) and [Funding](/funding).",
      },
      {
        q: "When can I apply?",
        a: "In 2026, Council Funding and Space Credits were open until 31 August, and the Resilience Fund opened on 2 February. NUSSU has confirmed that the funds run again in AY2026/27 at the same times of year, and confirms each window every term. See [Funding](/funding) for amounts.",
      },
    ],
  },
  {
    name: "Events",
    items: [
      {
        q: "What are the big NUSSU events?",
        a: "RAG & Flag (since 1958, with more than S$330,000 raised in 2026, which qualified for the SG Gives Matching Grant), Union Camp, Student Life Fair and Supernova. See [Campus Life](/campus-life) and the [freshman guide](/freshman-guide).",
      },
      {
        q: "Where do I find events during the semester?",
        a: "On the NUSSU Instagram accounts (@mynussu, @nusstudentlife, @nussuwelfare), the Telegram channel t.me/nushappenings and the [Resources](/resources) page.",
      },
    ],
  },
  {
    name: "Support",
    items: [
      {
        q: "Who do I talk to about a problem?",
        a: "For welfare and wellbeing, see [Student Support](/student-support). For something that affects many students, write to NUSSU through the Feedback Form link in the site menu or the role mailboxes. See [Feedback](/feedback).",
      },
      {
        q: "How do I contact NUSSU?",
        a: `${["President", "Vice-President (Internal)", "Vice-President (External)", "Student Welfare Secretary", "Student Life Secretary"]
          .map(roleLink)
          .join(". ")}. Other mailboxes are on the [About page](/about) and change each year with the new Executive Committee.`,
      },
      {
        q: "How can I join NUSSU's team?",
        a: "The Student Life Cell recruits for Union Camp and Supernova, and the committees announce their calls on Instagram. See [Get involved](/get-involved) and [Committees](/committees).",
      },
    ],
  },
];

const all: FaqEntry[] = groups.flatMap((g) => faqEntries(g.items));

export default function FaqPage() {
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH), faqSchema(all)]} />

      <PageIntro
        variant="article"
        eyebrow="About"
        title="NUSSU FAQ"
        lead="Short answers about the NUS Students' Union, written for students."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      {groups.map((g, i) => (
        <Section key={g.name} name={g.name} top={i === 0 ? "none" : "default"}>
          <FaqList items={faqEntries(g.items)} />
        </Section>
      ))}

      <RelatedLinks
        links={[
          { label: "About NUSSU", href: "/about", text: "Structure, roles, funds and constituent clubs." },
          { label: "History", href: "/history", text: "From 1949 to the reopening of Yusof Ishak House." },
          { label: "Student Support", href: "/student-support", text: "Funds, health and counselling across NUS." },
          { label: "Freshman guide", href: "/freshman-guide", text: "Orientation and your first weeks." },
          { label: "Get involved", href: "/get-involved", text: "Ways to join the team." },
          { label: "Feedback", href: "/feedback", text: "Tell NUSSU what needs to change." },
        ]}
      />
    </Page>
  );
}
