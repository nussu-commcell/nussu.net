import type { Metadata } from "next";
import { CalendarDays, Landmark, MapPin, Users } from "lucide-react";
import { ADDRESS } from "@/components/shell/data";
import { FaqList, faqSchema, type FaqEntry } from "@/components/ds";
import { Block, Channels, GuidePage, PHOTOS, Split, Stats } from "@/components/blocks";
import { ABOUT_CRUMB, HOME_CRUMB, mailbox, roleLink } from "@/components/pages/about/data";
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
        a: "NUSSU is the National University of Singapore Students' Union. It is a student-run institution that represents over 30,000 full-time NUS undergraduates and organises student life on campus. NUSSU describes itself as autonomous from the university administration in operations and budget, and as the bridge between students and the University's senior management.",
      },
      {
        q: "What does NUSSU do?",
        a: "NUSSU describes three parts to its work. Events: flagship initiatives such as RAG & Flag, Union Camp, Student Life Fair and Supernova, plus student workshops and partnerships. Advocacy: policy reform, mental health support, campus upgrades, financial management and welfare, including the Exam Welfare Pack and the Freshman Welfare Gift. Governance: oversight of orientation programmes, sponsorship guidelines, financial accountability and disciplinary proceedings. It also offers funds to students and student groups. See the [About page](/about).",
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
        a: "By the NUSSU Council, the Union's top governing authority. It is made up of representatives of the Executive Committee and the 14 constituent clubs (10 faculty clubs and 4 non-faculty clubs), and it works with the associate bodies from the hostels. Each club has a management committee. The club's President and up to three other committee members serve as Council Representatives.",
      },
      {
        q: "Who is on the Executive Committee?",
        a: "The Council elects eight Exco Representatives to the constitutional positions: President, Vice President (Internal), Vice President (External), Student Life Secretary, General Secretary, Communications Secretary, Financial Secretary and Student Welfare Secretary. Names and mailboxes are on the [About page](/about), which lists the Student Life office as Student Life Secretary. See [Committees](/committees).",
      },
      {
        q: "How is the Executive Committee chosen?",
        a: "Within the Union, not by a vote of all students. Constitutional office holders are elected by the Union Council, which is made up of representatives of the constituent clubs. An Exco is made up of the constitutional position holders, the Exco Representatives elected through each faculty and non-faculty club (they represent the undergraduates in their portfolio and link their club to the Exco), co-opted members recruited by application, and the members of NUSSU committees. Elections for student representative roles run from August to September, with nominations through the clubs. Students at large do not vote.",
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

const list = (name: string) => <FaqList items={faqEntries(groups.find((g) => g.name === name)!.items)} capitalize={false} />;
const gap = { marginTop: 56 } as const;

export default function FaqPage() {
  return (
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      schema={[faqSchema(all)]}
      hero={{
        eyebrow: "About",
        title: "NUSSU FAQ",
        lead: "Short answers about the NUS Students' Union, written for students.",
        chips: groups.map((g) => g.name),
        actions: [
          { label: "Give feedback", href: "/feedback" },
          { label: "About NUSSU", href: "/about", variant: "outlineLight" },
        ],
        image: PHOTOS.fieldFriends,
      }}
      facts={[
        { icon: Users, label: "Students represented", value: "Over 30,000 full-time undergraduates" },
        { icon: Landmark, label: "Constituent clubs", value: "14" },
        { icon: CalendarDays, label: "Since", value: "1949" },
        { icon: MapPin, label: "Based at", value: "Yusof Ishak House" },
      ]}
      related={[
        { label: "About NUSSU", href: "/about", text: "Structure, roles, funds and constituent clubs." },
        { label: "History", href: "/history", text: "From 1949 to the reopening of Yusof Ishak House." },
        { label: "Student Support", href: "/student-support", text: "Funds, health and counselling across NUS." },
        { label: "Freshman guide", href: "/freshman-guide", text: "Orientation and your first weeks." },
        { label: "Get involved", href: "/get-involved", text: "Ways to join the team." },
        { label: "Feedback", href: "/feedback", text: "Tell NUSSU what needs to change." },
      ]}
      cta={{
        title: "Ask NUSSU",
        text: "Tell NUSSU what needs to change.",
        primary: { label: "Give feedback", href: "/feedback" },
        secondary: { label: "Get involved", href: "/get-involved" },
        image: PHOTOS.studentsWalking,
      }}
    >
      <Block id="about" title="About" top="small">
        {list("About")}
      </Block>

      <Block id="explainers" title="Explainers" tone="tint" intro="Two slides from NUSSU's own Instagram explainers: what NUSSU is and what it does, and the NUSSU Council.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 400px))", gap: 32 }}>
          {[PHOTOS.explainer2, PHOTOS.explainer3].map((p) => (
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", borderRadius: 20, display: "block" }} />
          ))}
        </div>
      </Block>

      <Block id="membership" title="Membership">
        {list("Membership")}
      </Block>

      <Block id="council" title="Council" tone="tint">
        <Split
          reverse
          image={PHOTOS.council}
          level={3}
          points={[
            "The Council is the Union's top governing authority.",
            "It is made up of representatives of the Executive Committee and the 14 constituent clubs (10 faculty clubs and 4 non-faculty clubs).",
            "It works with the associate bodies from the hostels.",
          ]}
        />
        <div style={gap}>
          <Stats
            items={[
              { value: "14", label: "Constituent clubs on the Council" },
              { value: "10", label: "Faculty clubs" },
              { value: "4", label: "Non-faculty clubs" },
              { value: "8", label: "Exco Representatives elected by the Council" },
            ]}
          />
        </div>
        <div style={gap}>{list("Council")}</div>
      </Block>

      <Block id="funds" title="Funds">
        {list("Funds")}
      </Block>

      <Block id="events" title="Events" tone="tint">
        {list("Events")}
        <div style={gap}>
          <Channels
            columns={2}
            items={[
              { label: "NUSSU", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
              { label: "Student life", value: "@nusstudentlife", href: "https://www.instagram.com/nusstudentlife/" },
              { label: "Welfare", value: "@nussuwelfare", href: "https://www.instagram.com/nussuwelfare/" },
              { label: "Telegram channel", value: "t.me/nushappenings", href: "https://t.me/nushappenings" },
            ]}
          />
        </div>
      </Block>

      <Block id="support" title="Support">
        {list("Support")}
        <div style={gap}>
          <Channels
            items={[
              { kind: "email", label: "President", value: mailbox("President"), href: `mailto:${mailbox("President")}` },
              { kind: "email", label: "Vice-President (Internal)", value: mailbox("Vice-President (Internal)"), href: `mailto:${mailbox("Vice-President (Internal)")}` },
              { kind: "email", label: "Vice-President (External)", value: mailbox("Vice-President (External)"), href: `mailto:${mailbox("Vice-President (External)")}` },
              { kind: "email", label: "Student Welfare Secretary", value: mailbox("Student Welfare Secretary"), href: `mailto:${mailbox("Student Welfare Secretary")}` },
              { kind: "email", label: "Student Life Secretary", value: mailbox("Student Life Secretary"), href: `mailto:${mailbox("Student Life Secretary")}` },
            ]}
          />
        </div>
      </Block>
    </GuidePage>
  );
}
