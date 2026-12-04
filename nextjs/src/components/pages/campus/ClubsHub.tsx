import Link from "next/link";
import { CalendarDays, Globe, HandCoins, Landmark, Laptop, Lightbulb, Music, Palette, Trophy, Users, Video } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Split, Stats, Steps } from "@/components/blocks";
import { clubLogo } from "@/components/pages/media";
import { clubs } from "@/content/clubs";
import { SITE_URL } from "@/lib/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Clubs" }];
const NUSYNC = "https://nusync.nus.edu.sg/club_signup";

const faq: FaqEntry[] = [
  { q: "What does CCA mean at NUS?", a: "Co-curricular activity: the student groups you join outside class." },
  {
    q: "How many clubs are there?",
    a: "More than 200 student organisations take part in Student Life Fair. NUSSU has 14 constituent clubs.",
  },
  { q: "Am I already in a club?", a: "Yes. Every full-time undergraduate belongs to the constituent club of their faculty." },
  { q: "Where do I sign up?", a: "On NUSync's club sign-up page." },
  {
    q: "Who speaks for my club at NUSSU?",
    a: "The club's President and up to three other management committee members sit on the NUSSU Council. Each club also elects Exco Representatives, who serve the undergraduates in their portfolio and link the club to the Executive Committee.",
  },
  { q: "How do I start a club?", a: "A University society needs approval from the NUS President." },
];

const faculty = clubs.filter((c) => c.kind === "faculty club");
const open = clubs.filter((c) => c.kind === "open club");

const card = (c: (typeof clubs)[number], kind: string) => ({
  title: c.name,
  text: `For ${c.serves}.`,
  logo: clubLogo(c.slug, c.name),
  chips: [{ label: kind, tone: "orange" as const }, { label: c.short, tone: "light" as const }],
  href: `/clubs/${c.slug}`,
  more: "Club page",
});

export function ClubsHub() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NUSSU constituent clubs",
    itemListElement: clubs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${SITE_URL}/clubs/${c.slug}` })),
  };
  return (
    <GuidePage
      path="/clubs"
      current="/campus-life"
      crumbs={crumbs}
      schema={[schema]}
      hero={{
        eyebrow: "Campus Life",
        title: "NUS Clubs",
        lead: "NUS has more than 200 student organisations. See how they fit together, which ones are NUSSU's own constituent clubs, and how to join one this week.",
        chips: [{ label: "200+ groups", tone: "orange" }, "14 constituent clubs", "Sign up on NUSync"],
        actions: [
          { label: "NUSync club sign-up", href: NUSYNC },
          { label: "Student Life Fair", href: "/work/student-life-fair" },
        ],
        image: PHOTOS.studentLifeFair2,
      }}
      facts={[
        { icon: Users, label: "Student organisations", value: "More than 200" },
        { icon: Landmark, label: "NUSSU constituent clubs", value: "14: 10 faculty, 4 open" },
        { icon: Laptop, label: "Sign-up", value: <a href={NUSYNC} target="_blank" rel="noopener">NUSync</a> },
        { icon: CalendarDays, label: "Student Life Fair 2026", value: "12 and 13 August, UTown" },
      ]}
      faq={faq}
      related={[
        { label: "Events", href: "/events", text: "RAG & Flag, Student Life Fair, Supernova and more" },
        { label: "Student Life Fair", href: "/work/student-life-fair", text: "Meet 200+ groups in one place" },
        { label: "Halls", href: "/halls", text: "The six halls of residence" },
        { label: "Get involved", href: "/get-involved", text: "Volunteer and join NUSSU committees" },
        { label: "Student support", href: "/student-support", text: "Funds, health and counselling across NUS." },
        { label: "About NUSSU", href: "/about", text: "Who runs the Union this year." },
      ]}
      cta={{
        title: "Find your group",
        text: "Pick two or three groups on NUSync, then come to the Student Life Fair in August for the widest choice in one place.",
        primary: { label: "NUSync club sign-up", href: NUSYNC },
        secondary: { label: "Get involved", href: "/get-involved" },
        image: PHOTOS.studentLifeFair,
      }}
    >
      <Block id="ccas">
        <Split image={PHOTOS.boothGame} title="CCAs" chips={[{ label: "Co-curricular activity", tone: "blue" }]}>
          <p>
            CCA stands for co-curricular activity. At NUS, CCAs are the student groups you join outside class: sports teams, performing arts,
            interest groups, societies, and cultural and religious groups. Sign-up runs on NUSync, the NUS platform for clubs and groups.
          </p>
          <p>The Office of Student Affairs groups the options into four categories.</p>
        </Split>
        <FeatureGrid
          columns={4}
          tone="blue"
          items={[
            { icon: Trophy, title: "Sports", text: "Teams and clubs for play and competition." },
            { icon: Music, title: "Arts", text: "Performing arts and creative groups." },
            { icon: Lightbulb, title: "Interest groups and societies", text: "From academic societies to hobbies." },
            { icon: Globe, title: "Cultures and religions", text: "Groups built around culture and faith." },
          ]}
        />
      </Block>

      <Block id="numbers" top="small">
        <Stats
          items={[
            { value: "200+", label: "Student organisations at Student Life Fair" },
            { value: "14", label: "NUSSU constituent clubs" },
            { value: "10", label: "Faculty clubs" },
            { value: "4", label: "Non-faculty clubs" },
          ]}
        />
        <Callout tone="info" icon={Users} title="You are already a member of one of these clubs.">
          NUSSU has 14 constituent clubs, 10 faculty clubs and 4 non-faculty clubs, and each is overseen by a management committee. Every
          full-time undergraduate belongs to the one for their faculty. The club&apos;s President and up to three other committee members serve as
          NUSSU Council Representatives, which is how your faculty&apos;s voice reaches the Union.
        </Callout>
      </Block>

      <Block
        id="faculty-clubs"
        title="Faculty clubs"
        intro={
          <>
            The first ten clubs match NUS faculties and schools. They run faculty events, orientation camps and welfare for their students. In the
            2026 programme, Faculty Club Camps ran from 13 June to 6 July, and Orientation Week (Faculty) Camps from 16 to 26 July. See the{" "}
            <Link href="/freshman-guide">freshman guide</Link>.
          </>
        }
      >
        <PhotoCards columns={3} items={faculty.map((c) => card(c, "Faculty club"))} />
      </Block>

      <Block
        id="open-clubs"
        title="Open clubs"
        tone="tint"
        intro="Four constituent clubs are open to any student rather than tied to a faculty. Membership is optional, and the Students' Political Association is open to Singapore citizens."
      >
        <PhotoCards columns={4} items={open.map((c) => card(c, "Open club"))} />
      </Block>

      <Block id="exco-reps">
        <Split image={PHOTOS.explainer5} portrait title="Exco reps" reverse actions={[{ label: "Committees", href: "/committees" }]}>
          <p>
            Each faculty club and non-faculty club also takes part in electing the Exco Representatives who serve in NUSSU&apos;s Executive
            Committee. They represent the undergraduates in their portfolio and act as the link between their club and the Exco. Eight of them are
            elected by the NUSSU Council as the constitutional office holders.
          </p>
          <p>
            The elections run on each club&apos;s own pages in August and September. In 2026 the Students&apos; Sports Club, for example, opened
            nominations for its management committee and its NUSSU Exco Rep together, with separate forms and a Welcome Tea.
          </p>
        </Split>
      </Block>

      <Block id="how-to-join" title="How to join" tone="tint">
        <Steps
          columns={4}
          items={[
            {
              title: "Pick a category",
              text: (
                <>
                  Open{" "}
                  <a href={NUSYNC} target="_blank" rel="noopener">
                    NUSync&apos;s club sign-up page
                  </a>{" "}
                  and pick a category.
                </>
              ),
            },
            { title: "Shortlist groups", text: "Choose two or three groups, then message them or visit their booth." },
            { title: "Check the time", text: "Check the time commitment. Ask how many hours a week the group meets." },
            {
              title: "Visit the fair",
              text: (
                <>
                  Come to the <Link href="/work/student-life-fair">Student Life Fair</Link> in August for the widest choice in one place.
                </>
              ),
            },
          ]}
        />
      </Block>

      <Block id="student-life-fair">
        <Split
          image={PHOTOS.studentLifeFair}
          title="Student Life Fair"
          chips={[{ label: "12 and 13 August 2026", tone: "orange" }, "UTown"]}
          actions={[{ label: "Student Life Fair page", href: "/work/student-life-fair" }]}
        >
          <p>
            Student Life Fair is NUSSU&apos;s annual fair for student organisations. More than 200 groups set up booths so new students can meet
            them, and the fair draws crowds of over 10,000 across its days. In 2026 it ran on 12 and 13 August at UTown, straight after RAG Day and
            just before Supernova.
          </p>
        </Split>
      </Block>

      <Block
        id="starting-a-group"
        title="Starting a group"
        tone="tint"
        intro="Not every student group is a constituent club. NUS also has University societies, formed by students and not constituent bodies of the Union. A new society needs approval from the NUS President. NUSSU supports student groups with funds and services."
      >
        <FeatureGrid
          columns={4}
          items={[
            { icon: HandCoins, title: "Council Funding", text: "Up to $1,500 for student-led initiatives that benefit the NUS community." },
            { icon: Landmark, title: "Space Credits", text: "Eases the cost of booking venues in school compounds for approved activities of registered groups." },
            { icon: Video, title: "Zoom Premium", text: "For key appointment holders of student groups." },
            { icon: Palette, title: "Adobe Creative Cloud", text: "Semester licences for student leaders." },
          ]}
        />
        <Callout tone="info" title="Dates and rules change each year" action={{ label: "Funding", href: "/funding", variant: "outline" }}>
          Check the details on the <Link href="/about">About page</Link> and see <Link href="/funding">Funding</Link>. To work with NUSSU itself,
          see <Link href="/get-involved">Get involved</Link>.
        </Callout>
      </Block>
    </GuidePage>
  );
}
