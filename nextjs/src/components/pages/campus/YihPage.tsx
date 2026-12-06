import Link from "next/link";
import { Building2, CalendarCheck, Coffee, DoorOpen, Fan, Gift, Landmark, MapPin, Monitor, Music, ScrollText, Users, Wind } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { BodyText, Block, Callout, FeatureGrid, GuidePage, PHOTOS, Split } from "@/components/blocks";
import { SITE_URL } from "@/lib/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Yusof Ishak House" }];

const faq: FaqEntry[] = [
  { q: "What is Yusof Ishak House?", a: "It is the NUS student centre at Kent Ridge. NUSSU, the NUS Students' Union, is based on Level 4." },
  { q: "When did YIH reopen?", a: "On 15 October 2025, after a three-year rejuvenation." },
  {
    q: "Where is NUSSU in YIH?",
    a: "On Level 4, with the NUSSU Club Room and the NUSSU Computer Lab named on the reopening programme.",
  },
  {
    q: "How do I contact NUSSU?",
    a: (
      <p>
        Use the role mailboxes on the <Link href="/about">About page</Link>, the feedback form in the footer, or follow @mynussu on Instagram.
      </p>
    ),
    text: "Use the role mailboxes on the About page, the feedback form in the footer, or follow @mynussu on Instagram.",
  },
];

export function YihPage() {
  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Yusof Ishak House",
    description: "The student centre of the National University of Singapore at Kent Ridge, home of the NUS Students' Union.",
    url: `${SITE_URL}/yusof-ishak-house`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "31 Lower Kent Ridge Road",
      addressLocality: "Singapore",
      postalCode: "119077",
      addressCountry: "SG",
    },
  };
  return (
    <GuidePage
      path="/yusof-ishak-house"
      current="/campus-life"
      crumbs={crumbs}
      schema={[place]}
      hero={{
        eyebrow: "Campus Life",
        title: "Yusof Ishak House",
        lead: "Yusof Ishak House, known as YIH, is the student hub of NUS at Kent Ridge and the home of the NUS Students' Union. Start here to find NUSSU, a club or a place to rehearse.",
        chips: [{ label: "YIH", tone: "orange" }, "Home of NUSSU", "Level 4"],
        actions: [
          { label: "YIH reopening", href: "/yih-reopening" },
          { label: "About NUSSU", href: "/about" },
        ],
        image: { ...PHOTOS.yih, alt: "Yusof Ishak House at NUS Kent Ridge after its rejuvenation, a tiered cream building under trees", position: "50% 45%" },
        photoTag: { label: "Reopened 15 October 2025", tone: "light" },
      }}
      facts={[
        { icon: MapPin, label: "Address", value: "31 Lower Kent Ridge Road, Singapore 119077" },
        { icon: Building2, label: "NUSSU office", value: "Level 4" },
        { icon: CalendarCheck, label: "Reopened", value: "15 October 2025, after a three-year rejuvenation" },
        { icon: Landmark, label: "Home of", value: "NUS Students' Union (NUSSU)" },
      ]}
      faq={faq}
      related={[
        { label: "YIH reopening", href: "/yih-reopening", text: "The 15 October 2025 reopening day" },
        { label: "Clubs", href: "/clubs", text: "Find a group to join" },
        { label: "Campus guide", href: "/campus-guide", text: "Address, UTown and shuttle bus access" },
        { label: "Get involved", href: "/get-involved", text: "Work with NUSSU" },
        { label: "About NUSSU", href: "/about", text: "Who runs the Union this year." },
        { label: "Events", href: "/events", text: "What NUSSU plans from YIH." },
      ]}
      cta={{
        title: "Meet NUSSU",
        text: "To speak to NUSSU about a problem, an idea or a project, Level 4 is the address.",
        primary: { label: "About NUSSU", href: "/about" },
        secondary: { label: "Get involved", href: "/get-involved" },
        image: PHOTOS.workshopRoom,
      }}
    >
      <Block id="what-it-is">
        <Split image={PHOTOS.council} title="What it is" actions={[{ label: "Events", href: "/events" }]}>
          <p>
            YIH is the building where student life at NUS is organised. NUS describes it as the epicentre of student life on campus, and NUSSU, the
            students&apos; union that represents every full-time undergraduate, is based here. The building has hosted generations of student leaders
            working on the issues of their time.
          </p>
          <p>
            If you are new, YIH is where you will find the people behind the events you see on campus. RAG &amp; Flag, Union Camp, Student Life Fair
            and Supernova are all planned by NUSSU members who work from here. See the full list on the <Link href="/events">Events page</Link>.
          </p>
        </Split>
      </Block>

      <Block
        id="reopening"
        title="Reopening"
        tone="tint"
        intro="YIH officially reopened on 15 October 2025 after a three-year rejuvenation. Students used the day, from 11am to 6pm, to see the new spaces, try the facilities and meet NUSSU members. NUSSU President Stephen Chen said at the reopening that the foundation of the building has not changed, which reflects the foundation laid by past batches of student leaders."
      >
        <FeatureGrid
          items={[
            {
              icon: ScrollText,
              title: "History exhibit",
              chips: ["NUSSU Club Room"],
              text: "Called “Blueprints of the Union: The People, The Moments, Our Legacy”. It traced NUSSU from its roots in student activism to its role today as the voice of all undergraduates.",
            },
            {
              icon: Users,
              title: "Student Life Cell booth",
              chips: ["NUSSU Computer Lab"],
              text: "Members explained Union Camp, Open House Student Village, RAG & Flag and Student Life Fair, and asked students what they want from future events.",
            },
            {
              icon: Gift,
              title: "Student Welfare Cell booth",
              chips: ["Level 4"],
              text: "A quick trivia game and small prizes, about how NUSSU looks out for student wellbeing.",
            },
          ]}
        />
        <Callout tone="info" title="NUSSU marked the day with three things on Level 4." action={{ label: "YIH Reopening page", href: "/yih-reopening", variant: "outline" }}>
          Read more about the day on the <Link href="/yih-reopening">YIH Reopening page</Link>.
        </Callout>
      </Block>

      <Block id="level-4" title="Level 4" intro="Level 4 is NUSSU's floor. Two rooms are named on the reopening programme.">
        <FeatureGrid
          columns={2}
          tone="blue"
          items={[
            {
              icon: DoorOpen,
              title: "NUSSU Club Room",
              text: "Where student groups set up booths and exhibits. The Students' Political Association also showed its history here on the reopening day.",
            },
            { icon: Monitor, title: "NUSSU Computer Lab", text: "Where the Student Life Cell and Student Welfare Cell met students." },
          ]}
        />
        <Callout tone="dark" icon={Building2} title="To speak to NUSSU about a problem, an idea or a project, Level 4 is the address." action={{ label: "About NUSSU", href: "/about" }}>
          You can also write to the role mailboxes on the About page or use the feedback form in the footer of this site.
        </Callout>
      </Block>

      <Block id="spaces" title="Spaces" tone="tint" intro="NUS lists these features for the rejuvenated building.">
        <FeatureGrid
          columns={4}
          items={[
            {
              icon: Wind,
              title: "Open space",
              text: "Four levels of naturally ventilated open space, including a roof terrace. The space has ceiling fans and lights that switch on when someone is present, and it works for one person, a small group or a large event.",
            },
            { icon: Fan, title: "Multi-purpose rooms", text: "With an energy-efficient hybrid cooling system." },
            { icon: Music, title: "Studios", text: "Purpose-built music and dance studios." },
            { icon: Coffee, title: "PitStop@YIH", text: "A space where students can unwind through recreational activities." },
          ]}
        />
        <BodyText>
          <p>
            For a student, that means a place to rehearse, to hold a club meeting, to host a workshop and to rest between classes without needing a
            booked room.
          </p>
        </BodyText>
      </Block>

      <Block id="getting-there">
        <Split
          image={PHOTOS.campusSign}
          title="Getting there"
          chips={[{ label: "31 Lower Kent Ridge Road", tone: "orange", icon: MapPin }]}
          actions={[
            { label: "Campus Guide", href: "/campus-guide" },
            { label: "Campus tour", href: "/campus-tour" },
          ]}
        >
          <p>
            YIH is on the Kent Ridge campus at 31 Lower Kent Ridge Road, Singapore 119077. The <Link href="/campus-guide">Campus Guide</Link> covers the
            address, UTown, shuttle bus access and visitor rules.
          </p>
          <p>
            If you are visiting for a tour, read the <Link href="/campus-tour">campus tour page</Link> first: it lists the blackout dates and the
            visiting guidelines.
          </p>
        </Split>
      </Block>

      <Block id="clubs">
        <Split image={PHOTOS.studentLifeFair} title="Clubs" reverse actions={[{ label: "Clubs page", href: "/clubs" }]}>
          <p>
            YIH is where student groups gather. To find a group to join, see the <Link href="/clubs">Clubs page</Link>. Student Life Fair, which
            brings together more than 200 student organisations, takes place at UTown each August.
          </p>
        </Split>
      </Block>
    </GuidePage>
  );
}
