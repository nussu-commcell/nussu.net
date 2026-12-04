import Link from "next/link";
import type { Metadata } from "next";
import { Building2, CalendarClock, Handshake, Globe, Laptop, Landmark, Sparkles, UsersRound, Video, type LucideIcon } from "lucide-react";
import { committees } from "@/content/committees";
import { SITE_URL } from "@/lib/site";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { faqEntries } from "@/components/pages/about/rich";
import { Block, Callout, Channels, FeatureGrid, GuidePage, LOGO, PHOTOS, PhotoCards, Points, Split, Stats } from "@/components/blocks";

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

const positions = [
  "President",
  "Vice President (Internal)",
  "Vice President (External)",
  "Student Life Secretary",
  "General Secretary",
  "Communications Secretary",
  "Financial Secretary",
  "Student Welfare Secretary",
];

const committeeList = committees.filter((c) => c.kind === "NUSSU committee");
const unitList = committees.filter((c) => c.kind === "NUSSU unit");

const firstSentence = (text: string) => text.slice(0, text.indexOf(". ") + 1) || text;

const UNIT_ICON: Record<string, LucideIcon> = {
  isr: Globe,
  commit: Laptop,
  arceu: Handshake,
  "global-relations": Globe,
  nve: Building2,
  "special-projects": Sparkles,
};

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
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      schema={[list]}
      hero={{
        eyebrow: "About",
        title: "NUSSU Committees",
        lead: "The students behind the events, welfare projects, sponsor perks, magazine and student programmes you see across NUS.",
        chips: ["NUSSU committee", "NUSSU unit", "Welfare Cell", "Student Life Cell", "External Cell"],
        actions: [
          { label: "Get involved", href: "/get-involved" },
          { label: "About NUSSU", href: "/about", variant: "outline" },
        ],
        image: PHOTOS.workshop,
        photoTag: { label: "Committee members are students", tone: "light" },
      }}
      facts={[
        { icon: UsersRound, label: "Full-time undergraduates represented", value: "Over 30,000" },
        { icon: Landmark, label: "47th Council", value: "Seven cells" },
        { icon: CalendarClock, label: "Student Life Cell recruiting", value: "Until 13 December 2026" },
        { icon: CalendarClock, label: "BizCom recruiting", value: "Until 10 December 2026" },
      ]}
      faq={faq}
      related={[
        { label: "About NUSSU", href: "/about", text: "The Executive Committee, funds and constituent clubs." },
        { label: "Get involved", href: "/get-involved", text: "Every way into NUSSU, from helper roles to committees." },
        { label: "Clubs", href: "/clubs", text: "The 14 constituent clubs of NUSSU." },
        { label: "History", href: "/history", text: "How the students’ union grew from 1949 to today." },
      ]}
      cta={{
        title: "Join a committee",
        text: "Find the call for the next term on Instagram and in Get involved.",
        primary: { label: "Get involved", href: "/get-involved" },
        secondary: { label: "Clubs", href: "/clubs" },
        image: PHOTOS.recruitment,
      }}
    >
      <Block id="the-committees" title="Committees" top="small">
        <PhotoCards
          columns={2}
          items={committeeList.map((c) => ({
            title: c.name,
            text: firstSentence(c.intro),
            logo: c.logo ? { src: LOGO(c.logo), alt: `${c.name} logo` } : undefined,
            chips: [{ label: c.kind, tone: "orange" as const }, { label: c.cell ?? c.kind, tone: "light" as const }],
            href: `/committees/${c.slug}`,
            more: c.short,
          }))}
        />
        <Callout tone="info" icon={Video} title="A fifth committee" action={{ label: "@nussuvpc", href: "https://www.instagram.com/nussuvpc/", variant: "outline" }}>
          A fifth committee, Videography &amp; Photography, is listed on the About page. Follow it on Instagram at @nussuvpc.
        </Callout>
      </Block>

      <Block id="units" title="Units" intro="NUSSU Communications has confirmed these six units as part of the Union. They run their own programmes alongside the committees." tone="tint">
        <FeatureGrid
          items={unitList.map((c) => ({
            icon: UNIT_ICON[c.slug] ?? Sparkles,
            title: c.name,
            chips: [{ label: c.kind, tone: "blue" as const }, ...(c.cell ? [{ label: c.cell, tone: "light" as const }] : [])],
            text: firstSentence(c.intro),
            href: `/committees/${c.slug}`,
            more: c.short,
          }))}
        />
      </Block>

      <Block id="council">
        <Split
          image={PHOTOS.explainer3}
          portrait
          title="Council"
          points={[
            "NUSSU is a student-run institution that represents over 30,000 full-time NUS undergraduates.",
            "It takes the student voice to the University Administration on university-related matters, and says its work falls into three parts: Events, Advocacy and Governance.",
          ]}
          actions={[{ label: "Clubs", href: "/clubs" }]}
        >
          <p>
            The NUSSU Council is the Union&apos;s top governing authority. It is made up of representatives of the NUSSU Executive Committee (Exco) and the 14 constituent clubs, and it works with the associate bodies from the hostels. Each club is overseen by a management committee. The club&apos;s President and up to three other committee members serve as Council Representatives. See <Link href="/clubs">Clubs</Link>.
          </p>
        </Split>
      </Block>

      <Block id="cells" title="Cells" intro="The 47th Council is organised into seven cells: Internal, External, Student Life, Student Welfare, Secretariat, Financial and Comms. Committee members are students. The committees and units sit in them like this." tone="tint">
        <FeatureGrid
          columns={2}
          items={[
            {
              title: "Student Welfare Cell",
              text: (
                <p>
                  Plans welfare projects: <Link href="/committees/student-welfare">NUSSU Student Welfare</Link>.
                </p>
              ),
            },
            {
              title: "Student Life Cell",
              text: (
                <p>
                  Runs the biggest events: <Link href="/committees/student-life">NUSSU Student Life</Link> and <Link href="/committees/special-projects">Special Projects</Link>.
                </p>
              ),
            },
            {
              title: "External Cell",
              text: (
                <p>
                  Led by the Vice-President (External), works with sponsors and partners: <Link href="/committees/bizcom">NUSSU Business Committee</Link>, <Link href="/committees/arceu">ARCEU</Link> and the <Link href="/committees/global-relations">Global Relations Unit</Link>.
                </p>
              ),
            },
            {
              title: "Internal, Secretariat, Financial and Comms",
              text: (
                <p>
                  Support the Union&apos;s own work. The Communications Director oversees <Link href="/committees/the-ridge">The Ridge</Link> and the Videography &amp; Photography Committee.
                </p>
              ),
            },
          ]}
        />
      </Block>

      <Block id="who-leads">
        <Split
          reverse
          image={PHOTOS.explainer5}
          portrait
          title="Who leads"
          points={[
            "Eight Exco Representatives are elected by the Council to the constitutional positions.",
            "Names and mailboxes are on the About page and change each year.",
            "The About page lists the Student Life office as Student Life Secretary.",
            "BizCom sits under the External Cell.",
          ]}
          actions={[{ label: "About NUSSU", href: "/about" }]}
        >
          <p>
            Every other Exco Representative serves the undergraduates in their portfolio, and acts as the link between their constituent club and NUSSU Exco.
          </p>
        </Split>
        <Points columns={2} items={positions} />
      </Block>

      <Block id="elections" title="Elections" tone="tint">
        <Points
          items={[
            "Exco Representatives are chosen through the faculty clubs and the non-faculty clubs, not by a vote of all students.",
            "In August 2026 NUSSU told students to look at their club pages for the Exco Representative elections.",
            "A club such as the Students' Sports Club opened nominations for its management committee and for its NUSSU Exco Rep at the same time, with separate forms and a Welcome Tea, then ran a second round and co-option days in September.",
            "Beyond the elected representatives, the Exco includes co-opted students recruited by application and the members of NUSSU committees.",
          ]}
        />
        <Callout tone="info" icon={CalendarClock} title="12 August 2026">
          NUSSU held a Sharing Session &amp; Coffee Chat in Yusof Ishak House on 12 August 2026 to explain the roles and how the elections work.
        </Callout>
      </Block>

      <Block id="join-one" title="Join one" intro={<>The Student Life Cell is recruiting for 2026/27 until 13 December 2026, on a rolling basis, and BizCom until 10 December 2026. ISR recruits each August and The Ridge in August as well. See <Link href="/get-involved">Get involved</Link>.</>}>
        <Stats
          items={[
            { value: "13 Dec", label: "Student Life Cell 26/27 closes", note: "2026, rolling basis" },
            { value: "10 Dec", label: "BizCom closes", note: "2026" },
            { value: "August", label: "ISR and The Ridge recruit" },
          ]}
        />
        <Channels
          columns={4}
          items={[
            { label: "NUSSU", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
            { label: "Events channel", value: "t.me/nushappenings", href: "https://t.me/nushappenings" },
            { label: "Student Welfare", value: "@nussuwelfare", href: "https://www.instagram.com/nussuwelfare/" },
            { label: "Student Life", value: "@nusstudentlife", href: "https://www.instagram.com/nusstudentlife/" },
            { label: "BizCom", value: "@nussubizcom", href: "https://www.instagram.com/nussubizcom/" },
            { label: "ISR", value: "@nussuisr", href: "https://www.instagram.com/nussuisr/" },
            { label: "The Ridge", value: "@nussutheridge", href: "https://www.instagram.com/nussutheridge/" },
            { label: "Videography & Photography", value: "@nussuvpc", href: "https://www.instagram.com/nussuvpc/" },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
