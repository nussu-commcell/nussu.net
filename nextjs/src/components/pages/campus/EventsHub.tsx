import Link from "next/link";
import { CalendarDays, Heart, Medal, Mic, Music, Palette, PartyPopper, Tent, Trophy, Wrench } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Split, Stats, Timeline, photoForPath, type CardItem } from "@/components/blocks";
import { SITE_URL } from "@/lib/site";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Events" }];

const faq: FaqEntry[] = [
  { q: "Where are events announced?", a: "On @mynussu, @nusstudentlife and @nussuwelfare on Instagram, and on Telegram at t.me/nushappenings." },
  { q: "When is RAG Day?", a: "RAG Day 2026 was on 8 August at UTown Town Green." },
  { q: "When is the Student Life Fair?", a: "The 2026 fair ran on 12 and 13 August at UTown." },
  { q: "Who runs Supernova?", a: "NUSSU and the Cultural Activities Club organise it, co-presented by the Office of Student Affairs and University Campus Infrastructure." },
];

type Signature = { slug: string; title: string; tag: string; text: string };
const signature: Signature[] = [
  {
    slug: "rag-flag",
    title: "RAG & Flag",
    tag: "RAG Day, 8 August 2026",
    text: "The annual charity drive for the Community Chest: Flag fundraising across Singapore, then RAG Day performances at UTown.",
  },
  {
    slug: "student-life-fair",
    title: "Student Life Fair",
    tag: "12 and 13 August 2026",
    text: "More than 200 student organisations set up booths so new students can find their group.",
  },
  {
    slug: "supernova",
    title: "Supernova",
    tag: "14 August 2026",
    text: "An outdoor music and dance concert at UTown Green with student performers.",
  },
  {
    slug: "union-camp",
    title: "Union Camp",
    tag: "11 to 13 July 2026",
    text: "One of the largest inter-faculty camps at NUS, built to help freshmen make friends across faculties.",
  },
];

const welfare: Signature[] = [
  { slug: "exam-welfare-pack", title: "Exam Welfare Pack", tag: "Welfare", text: "Handed to the 10 major faculties for onward distribution to students." },
  { slug: "freshman-welfare-gift", title: "Freshman Welfare Gift", tag: "Welfare", text: "A free T-shirt for incoming freshmen. Show your NUS admin card to claim it." },
];

const card = (s: Signature): CardItem => ({
  title: s.title,
  text: s.text,
  image: { ...photoForPath(`/work/${s.slug}`), alt: `${s.title} at NUS` },
  chips: [{ label: s.tag, tone: "orange" }],
  href: `/work/${s.slug}`,
  more: "Read more",
});

const org = { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL };
const event = (name: string, startDate: string, endDate: string | undefined, place: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name,
  startDate,
  ...(endDate ? { endDate } : {}),
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: place, address: { "@type": "PostalAddress", addressLocality: "Singapore", addressCountry: "SG" } },
  organizer: org,
  url,
});

export function EventsHub() {
  const schema = [
    event("NUSSU Union Camp 2026", "2026-07-11", "2026-07-13", "Across NUS campus", `${SITE_URL}/work/union-camp`),
    event("NUSSU RAG Day 2026", "2026-08-08", undefined, "UTown Town Green, NUS", `${SITE_URL}/work/rag-flag`),
    event("NUSSU Student Life Fair 2026", "2026-08-12", "2026-08-13", "UTown, NUS", `${SITE_URL}/work/student-life-fair`),
    event("Supernova: Rising Star 2026", "2026-08-14", undefined, "UTown Green, NUS", `${SITE_URL}/work/supernova`),
    event("NUS Open House 2026", "2026-03-07", undefined, "University Town, NUS", `${SITE_URL}/events`),
    event("OVERDRIVE 2027", "2027-03-22", "2027-03-23", "Central Library Forum, NUS", `${SITE_URL}/clubs/cultural-activities`),
  ];
  return (
    <GuidePage
      path="/events"
      current="/campus-life"
      crumbs={crumbs}
      schema={schema}
      hero={{
        eyebrow: "Campus Life",
        title: "NUSSU Events",
        lead: "NUSSU organises the biggest student events at NUS. See them with the 2026 dates we have, plus the events run by constituent clubs and halls.",
        chips: [{ label: "RAG & Flag", tone: "orange" }, "Student Life Fair", "Supernova", "Union Camp"],
        actions: [
          { label: "NUS Events 2026", href: "/events/2026" },
          { label: "Telegram updates", href: "https://t.me/nushappenings" },
        ],
        image: PHOTOS.ragFlag,
        photoTag: { label: "RAG Day", tone: "light" },
      }}
      facts={[
        { icon: Tent, label: "Union Camp", value: "11 to 13 July 2026" },
        { icon: Heart, label: "RAG Day", value: "8 August 2026, UTown Town Green" },
        { icon: CalendarDays, label: "Student Life Fair", value: "12 and 13 August 2026, UTown" },
        { icon: Music, label: "Supernova", value: "14 August 2026, UTown Green" },
      ]}
      faq={faq}
      related={[
        { label: "Clubs", href: "/clubs", text: "The 14 constituent clubs and how to join a CCA" },
        { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "Where NUSSU plans these events" },
        { label: "Freshman", href: "/freshman", text: "Camps, orientation and the 2026 programme" },
        { label: "Welfare", href: "/welfare", text: "Exam packs, the freshman gift and funds." },
        { label: "About NUSSU", href: "/about", text: "Who runs the Union this year." },
        { label: "Blog", href: "/blog", text: "Every weekly NUSSU post." },
      ]}
      cta={{
        title: "Stay updated",
        text: "NUSSU's Instagram accounts and the Telegram channel t.me/nushappenings carry weekly updates.",
        primary: { label: "Telegram channel", href: "https://t.me/nushappenings" },
        secondary: { label: "Weekly posts", href: "/blog" },
        image: PHOTOS.glowsticks,
      }}
    >
      <Block id="signature" title="Signature">
        <PhotoCards columns={2} items={signature.map(card)} />
      </Block>

      <Block id="dates" title="2026 dates" tone="tint">
        <Timeline
          items={[
            { label: "7 March", title: "Open House Student Village", text: "University Town." },
            { label: "11 to 13 July", title: "Union Camp", text: "Across campus, the same dates as 2025." },
            { label: "25 July and 1 August", title: "Flag", text: "25 July (faculties) and 1 August (hostels), across Singapore." },
            { label: "8 August", title: "RAG Day", text: "UTown Town Green." },
            { label: "12 and 13 August", title: "Student Life Fair", text: "UTown." },
            { label: "14 August", title: "Supernova", text: "UTown Green." },
            { label: "2 September", title: "Back to School", text: "11am to 4pm, Town Plaza, UTown, run by NUSSU Welfare Projects." },
            { label: "2 September", title: "SPARKFEST", text: "10:30am to 6pm, Town Plaza, UTown, run by BizCom." },
            { label: "30 October", title: "HallowNUS", text: "5pm to 9pm, Town Plaza, the first campus-wide Halloween at NUS." },
          ]}
        />
      </Block>

      <Block id="year-by-year" title="Year by year" intro="The dates NUSSU has announced for its biggest events in recent years.">
        <FeatureGrid
          columns={2}
          items={[
            {
              icon: Tent,
              title: "Union Camp",
              text: "Camp Elementa ran from 12 to 15 July 2024 over four days and two nights, and Camp Fortuna from 11 to 13 July 2025 over three days and two nights. Fees were $60 with accommodation and $55 without in both years. The 2025 sign-ups closed on 12 June, five days early, because of demand.",
            },
            {
              icon: CalendarDays,
              title: "Student Life Fair",
              text: "11 and 12 August 2022, 17 and 18 August 2023, 14 to 16 August 2024, 13 to 15 August 2025 and 12 and 13 August 2026.",
            },
            {
              icon: Music,
              title: "Supernova",
              text: "At UTown Green: 16 August 2024, 15 August 2025 and 14 August 2026. Groups audition for the stage, and 15 finalists performed in both 2025 and 2026.",
            },
            { icon: PartyPopper, title: "Special Projects", text: "Valentine's Day by Special Projects: 11 February 2025. Movie Under the Stars: 4 April 2025." },
          ]}
        />
      </Block>

      <Block id="coming-up">
        <Split
          image={PHOTOS.festivalDance}
          title="Coming up"
          reverse
          chips={[{ label: "22 and 23 March 2027", tone: "orange" }, "Central Library Forum"]}
          actions={[{ label: "Cultural Activities Club", href: "/clubs/cultural-activities" }]}
        >
          <p>
            OVERDRIVE 2027, the <Link href="/clubs/cultural-activities">Cultural Activities Club</Link>&apos;s annual day-to-night arts carnival, is
            on 22 and 23 March 2027 at the Central Library Forum under the theme Intertidal. The 2026 edition ran on 11 March 2026.
          </p>
        </Split>
      </Block>

      <Block
        id="charity-totals"
        title="Charity totals"
        tone="tint"
        intro="RAG & Flag has raised more every year since 2024. These are the totals as NUS News published them. The 2026 total qualified for the SG Gives Matching Grant."
      >
        <Stats
          items={[
            { value: "S$330k", label: "2026: more than S$330,000", note: "Close to 2,400 flaggers and more than 2,000 performers." },
            { value: "S$260k", label: "2025: close to S$260,000", note: "More than 1,500 flaggers and 2,000 performers." },
            { value: "S$212k", label: "2024: more than S$212,000", note: "About 1,300 flaggers and 1,400 performers." },
            { value: "S$230k", label: "2022: close to S$230,000", note: "When the event returned in person after three years." },
          ]}
        />
        <Callout tone="info" icon={Heart} title="Over 17 years, RAG & Flag has raised over S$5.2 million." action={{ label: "RAG & Flag", href: "/work/rag-flag", variant: "outline" }}>
          See the RAG &amp; Flag page for the beneficiaries and sources.
        </Callout>
      </Block>

      <Block id="welfare" title="Welfare">
        <PhotoCards columns={2} items={welfare.map(card)} />
        <Callout tone="info" title="Workshops and treasure hunts" action={{ label: "Welfare", href: "/welfare", variant: "outline" }}>
          NUSSU Student Welfare also runs workshops and treasure hunts through the semester.
        </Callout>
      </Block>

      <Block id="clubs-and-halls" title="Clubs and halls" tone="tint" intro="Constituent clubs and halls run events of their own.">
        <FeatureGrid
          items={[
            { icon: Trophy, title: "Inter-Faculty Games", text: "Organised by the Students' Sports Club.", href: "/clubs/sports", more: "Students' Sports Club" },
            { icon: Palette, title: "OVERDRIVE", text: "At the NUS Arts Festival, led by the Cultural Activities Club.", href: "/clubs/cultural-activities", more: "Cultural Activities Club" },
            { icon: Wrench, title: "CDE Day", text: "From the CDE Club.", href: "/clubs/design-and-engineering", more: "CDE Club" },
            { icon: Mic, title: "Kent Ridge Ministerial Forum", text: "From the Students' Political Association.", href: "/clubs/political-association", more: "Students' Political Association" },
            { icon: Medal, title: "Inter-Hall Games", text: "Run by the six halls.", href: "/halls", more: "Halls" },
          ]}
        />
      </Block>

      <Block
        id="earlier-years"
        title="Earlier years"
        intro="In 2024, the Student Life Fair ran on 14, 15 and 16 August with 200 or more CCAs, RAG Day was on 10 August and Supernova on 16 August, from 6:15pm to 10:30pm."
      >
        <Stats
          items={[
            { value: "200+", label: "CCAs at the 2024 Student Life Fair" },
            { value: "15,000+", label: "Exam welfare packs given out" },
            { value: "81", label: "Freshmen orientation camps coordinated in the 47th term" },
          ]}
        />
      </Block>

      <Block id="archive" title="Archive" tone="tint" intro="Year by year, with every weekly issue. The full list of issues is on the blog.">
        <PhotoCards
          items={[
            { title: "NUS Events 2026", image: PHOTOS.supernovaStage, href: "/events/2026", more: "See 2026", chips: [{ label: "2026", tone: "orange" }] },
            { title: "NUS Events 2025", image: PHOTOS.concertNight, href: "/events/2025", more: "See 2025", chips: [{ label: "2025", tone: "orange" }] },
            { title: "NUS Events 2024", image: PHOTOS.stageFlags, href: "/events/2024", more: "See 2024", chips: [{ label: "2024", tone: "orange" }] },
          ]}
        />
      </Block>

      <Block id="updates" title="Updates" intro="NUSSU's Instagram accounts and the Telegram channel carry weekly updates. The blog keeps every weekly post.">
        <Channels
          columns={4}
          items={[
            { label: "NUSSU", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
            { label: "Student Life", value: "@nusstudentlife", href: "https://www.instagram.com/nusstudentlife/" },
            { label: "Student Welfare", value: "@nussuwelfare", href: "https://www.instagram.com/nussuwelfare/" },
            { label: "Telegram", value: "t.me/nushappenings", href: "https://t.me/nushappenings" },
          ]}
        />
      </Block>

      <Block id="past">
        <Split
          image={PHOTOS.yih}
          title="Past"
          chips={[{ label: "15 October 2025", tone: "orange" }]}
          actions={[
            { label: "YIH Reopening", href: "/yih-reopening" },
            { label: "Yusof Ishak House guide", href: "/yusof-ishak-house" },
          ]}
        >
          <p>Yusof Ishak House reopened on 15 October 2025 after a three-year rejuvenation.</p>
        </Split>
      </Block>
    </GuidePage>
  );
}
