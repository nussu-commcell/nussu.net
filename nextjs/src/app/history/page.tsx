import Link from "next/link";
import type { Metadata } from "next";
import { Building2, CalendarClock, Flag, GraduationCap, History, Landmark, Megaphone, Scale, Users } from "lucide-react";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { UPDATED, pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, Points, Split, Stats, Timeline } from "@/components/blocks";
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
  { label: "NUSSU explainer, Instagram @mynussu, 8 August 2026", href: "https://www.instagram.com/p/Dbxs9_bCby-/" },
  { label: "University of Malaya formation date, New Straits Times", href: "https://www.pressreader.com/malaysia/new-straits-times/20180829/282823602044214" },
  { label: "University of Malaya in Singapore, NLB BiblioAsia", href: "https://biblioasia.nlb.gov.sg/vol-22/issue-1/apr-jun-2026/the-university-of-malaya-in-singapore" },
  { label: "First secretary-general of UMSU, James Puthucheary", href: "https://www.jamesputhucheary.org/1949-2/" },
  {
    label: "Early years, Yeo Kim Wah, Student Politics in University of Malaya, 1949-51",
    href: "https://www.cambridge.org/core/journals/journal-of-southeast-asian-studies/article/student-politics-in-university-of-malaya-194951/5034ADFD9E27572BF7214B62AB4849B6",
  },
  { label: "Names and the 1957 welfare week, NUSSU Rag and Flag on Wikipedia", href: "https://en.wikipedia.org/wiki/NUSSU_Rag_and_Flag" },
  { label: "Orientation history, NUS Office of Student Affairs", href: "https://osa.nus.edu.sg/freshman-orientation-programme/history/" },
  { label: "NUSSU RAG & Flag, NUS Office of Student Affairs", href: "https://osa.nus.edu.sg/event/nussu-rag-and-flag/" },
  { label: "NUS formed in 1980, NUS About", href: "https://nus.edu.sg/about" },
  { label: "NUS formed in 1980, NUS Bulletin", href: "https://www.nus.edu.sg/nusbulletin/ay202324/general-information/about-nus/" },
  { label: "University of Singapore in 1962, NUS", href: "https://nus.edu.sg/about/founded-by-the-community" },
  { label: "Nanyang University's last convocation, NUS FASS", href: "https://fass.nus.edu.sg/srn/2022/08/30/30972/" },
  { label: "RAG & Flag total 2022, NUS News", href: "https://news.nus.edu.sg/colour-and-carnival-energy-nussu-rag--flag-day-returns-in-person-after-a-three-year-hiatus/" },
  { label: "RAG & Flag total 2024, NUS News", href: "https://news.nus.edu.sg/nus-students-raise-more-than-s212000-for-charities-through-nussu-rag--flag-2024/" },
  { label: "RAG & Flag total 2025, NUS News", href: "https://news.nus.edu.sg/nus-students-raise-close-to-s260000-for-charities-through-nussu-rag--flag-2025/" },
  { label: "RAG & Flag total 2026, NUS News", href: "https://news.nus.edu.sg/nus-students-raise-over-s330000-to-uplift-communities-through-the-68th-rag--flag-day/" },
  { label: "Second female President, NUS News", href: "https://news.nus.edu.sg/nus-students-union-elects-second-female-president/" },
  { label: "Yusof Ishak House reopening, NUS News", href: "https://news.nus.edu.sg/yusof-ishak-house-reopens-as-the-epicentre-of-student-life-at-nus/" },
  { label: "YIH reopening", href: "/yih-reopening" },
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
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      schema={[article]}
      hero={{
        eyebrow: "About",
        title: "NUSSU History",
        lead: "A student union for a new university, a charity week that became orientation, and a reopened home.",
        chips: ["1949", "1962", "1980", "2025"],
        actions: [
          { label: "About NUSSU", href: "/about" },
          { label: "YIH reopening", href: "/yih-reopening", variant: "outline" },
        ],
        image: PHOTOS.campusSign,
        photoTag: { label: "Since 1949", tone: "light" },
      }}
      facts={[
        { icon: History, label: "About page shows", value: "Since 1949" },
        { icon: CalendarClock, label: "Years of history in 2026", value: "77, from the University of Malaya's opening" },
        { icon: Landmark, label: "Names the Union has carried", value: "Three" },
        { icon: Users, label: "Full-time undergraduates represented", value: "Over 30,000" },
      ]}
      sources={sources}
      related={[
        { label: "About NUSSU", href: "/about", text: "What the union does and who leads it." },
        { label: "YIH reopening", href: "/yih-reopening", text: "The 2025 reopening and the history exhibit." },
        { label: "RAG & Flag", href: "/work/rag-flag", text: "The annual charity event, as it runs today." },
        { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "The building NUSSU calls home." },
        { label: "Freshman guide", href: "/freshman-guide", text: "Orientation today, led by NUSSU." },
        { label: "FAQ", href: "/faq", text: "Short answers about NUSSU." },
      ]}
      cta={{
        title: "Visit the Union",
        text: "NUSSU sits in Yusof Ishak House, which reopened on 15 October 2025.",
        primary: { label: "YIH reopening", href: "/yih-reopening" },
        secondary: { label: "About NUSSU", href: "/about" },
        image: PHOTOS.yih,
      }}
    >
      <Block id="1949" title="1949" intro="The NUS Students' Union traces its roots to 1949, the year the University of Malaya began in Singapore.">
        <FeatureGrid
          items={[
            {
              icon: GraduationCap,
              title: "A new university",
              text: "The University came into being on 8 October 1949, from the merger of the King Edward VII College of Medicine (founded 1905) and Raffles College (founded 1928).",
            },
            {
              icon: Users,
              title: "A union at once",
              text: "Students formed the University of Malaya Students' Union (UMSU) at once. James Puthucheary was named its first secretary-general on 22 November 1949. Historians have studied the union's early years, for example in Yeo Kim Wah's paper on student politics in the University of Malaya from 1949 to 1951.",
            },
            {
              icon: History,
              title: "Since 1949",
              text: (
                <p>
                  NUSSU&apos;s <Link href="/about">About page</Link> shows &quot;Since 1949&quot;. Counting from the University of Malaya&apos;s opening, the union has 77 years of history in 2026. NUS has a longer story of its own, and this page follows the students&apos; union only.
                </p>
              ),
            },
          ]}
        />
      </Block>

      <Block id="names" title="Names" intro="The students’ union has carried three names, following the university." tone="tint">
        <Timeline
          items={[
            { label: "1949", title: "University of Malaya Students’ Union", text: "The first name, from the University of Malaya's opening in Singapore." },
            {
              label: "1 Jan 1962",
              title: "University of Singapore Students’ Union",
              text: "The Singapore division of the University of Malaya became the autonomous University of Singapore on 1 January 1962.",
            },
            {
              label: "8 Aug 1980",
              title: "National University of Singapore Students’ Union (NUSSU)",
              text: "NUS was formed on 8 August 1980, when the University of Singapore merged with Nanyang University. Nanyang University held its last convocation on 16 August 1980.",
            },
          ]}
        />
      </Block>

      <Block id="rag-flag">
        <Split
          image={PHOTOS.ragFlag}
          title="RAG & Flag"
          chips={[{ label: "Welfare Week 1957", tone: "orange", icon: Flag }]}
          points={[
            "In 1957 the 9th Student Union Executive Committee, led by President Frederick Samuel, planned the first Students' Welfare Week for November 1957.",
            "The patron was Tunku Abdul Rahman, then Prime Minister of the Federation of Malaya.",
            "The week included a forum on the student's role in society, a blood donation campaign, a mega concert, a Flag Day and a procession of floats through the city.",
            "Flag Day proceeds went to the Singapore Association for the Deaf and Dumb, the Marymount Vocational School for Girls and a Johor project for children.",
          ]}
          actions={[{ label: "RAG & Flag today", href: "/work/rag-flag" }]}
        >
          <p>
            That grew into NUSSU RAG &amp; Flag, started in 1958 or 1959 depending on the source, and described by NUS as an annual signature orientation event since 1958. It supports the Community Chest. The project split into two events, Flag and Rag, in the 1980s. Rag Day stayed on campus from the 1980s, and in 2007 the Rag procession returned to the city.
          </p>
        </Split>
        <Stats
          items={[
            { value: "S$230k", label: "Raised in 2022", note: "Close to S$230,000, when RAG & Flag returned in person after a three-year hiatus" },
            { value: "S$212k", label: "Raised in 2024", note: "More than S$212,000" },
            { value: "S$260k", label: "Raised in 2025", note: "Close to S$260,000" },
            { value: "S$330k", label: "Raised in 2026", note: "More than S$330,000, the 68th edition" },
          ]}
        />
        <Callout tone="info" icon={Flag} title="Over S$5.2 million">
          Over 17 years RAG &amp; Flag has raised over S$5.2 million. Read about the event today on the <Link href="/work/rag-flag">RAG &amp; Flag page</Link>.
        </Callout>
      </Block>

      <Block id="orientation" tone="tint">
        <Split
          reverse
          image={PHOTOS.studentLifeFair2}
          title="Orientation"
          points={[
            "Orientation at NUS grew out of RAG & Flag.",
            "Through the 1960s to the 1980s, orientation settled around July and August to match the start of Semester 1, and RAG & Flag became a spectacle across the Kent Ridge campus.",
            "From the 1990s, faculty and hostel camps remained central, and NUSSU and the University introduced the showcases of campus life that became today's Student Life Fair. The fair typically gathers more than 200 student organisations.",
          ]}
          actions={[{ label: "Freshman guide", href: "/freshman-guide" }]}
        >
          <p>
            Today the Freshman Orientation Programme is led by NUSSU with support from the NUS Office of Student Affairs. See the <Link href="/freshman-guide">freshman guide</Link>.
          </p>
        </Split>
      </Block>

      <Block id="milestones" title="Milestones">
        <Timeline
          items={[
            { label: "1962", text: "The University of Singapore becomes autonomous, on 1 January." },
            { label: "1980", text: "NUS is formed on 8 August, from the University of Singapore and Nanyang University." },
            { label: "2007", text: "The Rag procession returns to the city." },
            { label: "2020", text: "NUS reports that its students' union elected a second female President." },
            { label: "2022", text: "RAG & Flag returns in person after a three-year hiatus, raising close to S$230,000." },
            {
              label: "2025",
              text: (
                <p>
                  On 15 October, Yusof Ishak House reopens after a three-year rejuvenation, and NUSSU is based there. NUSSU marks the day with a history exhibit, &quot;Blueprints of the Union: The People, The Moments, Our Legacy&quot;, that traces the Union&apos;s milestones, faces and defining moments through the decades. See the <Link href="/yih-reopening">YIH reopening</Link>.
                </p>
              ),
            },
            {
              label: "2026",
              text: "The 47th NUSSU Executive Committee led RAG & Flag, Union Camp, Student Life Fair and Supernova. RAG & Flag raises more than S$330,000, which qualified for the SG Gives Matching Grant. The 47th term ended after HallowNUS on 30 October 2026, and the 48th Executive Committee has not yet been named.",
            },
          ]}
        />
      </Block>

      <Block id="terms" title="Terms" intro="Each Executive Committee (Exco) serves a term and sets a vision for it." tone="tint">
        <FeatureGrid
          items={[
            {
              icon: Building2,
              title: "45th term",
              chips: [{ label: "Ended 30 September 2024", tone: "orange" }],
              text: "Huang Ziwei was the 45th President, under the visions IncludiNUS and EnrichiNUS.",
            },
            {
              icon: Building2,
              title: "46th term",
              chips: [{ label: "For Students, By Students", tone: "orange" }],
              text: "Sean Pang Kai Xiong was the 46th President, with the vision \"For Students, By Students\" and three pillars: Student Welfare, Internships & Career, and Student Life.",
            },
            {
              icon: Building2,
              title: "47th term",
              chips: [{ label: "A Union with You and I", tone: "orange" }],
              text: "Stephen Chen Zhi Peng is the 47th President, with the vision \"A Union with You and I\": United, Needs-focused and Inclusive.",
            },
          ]}
        />
        <Callout tone="info" icon={Landmark} title="Cells of the 46th term">
          The 46th term ran cells for the Presidency, Student Life, Welfare, Communications, Internal affairs, Relations (renamed External by 2025), the Secretariat and Finance, which included NUSSU Venture Enterprise.
        </Callout>
      </Block>

      <Block id="policy-wins" title="Policy wins" intro="Wins reported to students.">
        <Points
          columns={2}
          items={[
            "An enhanced S/U option for the AY2025/26 intake, proposed to the University on 28 October 2024.",
            "Lower minimart prices on essentials (August 2026).",
            "Wider University Health Scheme cover in exam periods and \"spent records\" for minor disciplinary offences (September 2026).",
          ]}
        />
      </Block>

      <Block id="exco" tone="tint">
        <Split
          image={PHOTOS.explainer5}
          portrait
          title="Exco"
          points={[
            "The constitutional position holders.",
            "The Exco Representatives elected through each faculty and non-faculty club.",
            "Co-opted members recruited by application.",
            "The members of NUSSU committees.",
          ]}
          actions={[
            { label: "Committees", href: "/committees" },
            { label: "FAQ", href: "/faq", variant: "outline" },
          ]}
        >
          <p>
            The Council elects eight of the Exco Representatives to the constitutional positions: President, two Vice Presidents (Internal and External), Student Life Secretary, General Secretary, Communications Secretary, Financial Secretary and Student Welfare Secretary. Students at large do not vote. See the <Link href="/faq">FAQ</Link> and <Link href="/committees">Committees</Link>.
          </p>
        </Split>
      </Block>

      <Block id="today" title="Today">
        <FeatureGrid
          items={[
            { icon: Megaphone, title: "Events", text: "Flagship initiatives, student workshops and partnerships." },
            { icon: Scale, title: "Advocacy", text: "Policy reform, mental health support, campus upgrades, financial management and welfare." },
            { icon: Landmark, title: "Governance", text: "Oversight of orientation programmes, sponsorship guidelines, financial accountability and disciplinary proceedings." },
          ]}
        />
        <Split
          reverse
          image={PHOTOS.council}
          level={3}
          title="The Council"
          points={[
            "NUSSU calls itself a student-run institution that represents over 30,000 full-time NUS undergraduates, and says it does these three things in its own words.",
            "The NUSSU Council is the top governing authority.",
            "It brings together the Executive Committee, the 14 constituent clubs (10 faculty clubs and 4 non-faculty clubs) and the associate bodies from the hostels: six halls, four Houses and five colleges.",
            "NUSSU sits in Yusof Ishak House and offers funds and services to students and student groups.",
          ]}
          actions={[
            { label: "About NUSSU", href: "/about" },
            { label: "Committees", href: "/committees", variant: "outline" },
          ]}
        />
        <Stats
          items={[
            { value: "30,000+", label: "Full-time undergraduates represented" },
            { value: "14", label: "Constituent clubs", note: "10 faculty clubs and 4 non-faculty clubs" },
            { value: "6", label: "Halls", note: "Plus four Houses and five colleges" },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
