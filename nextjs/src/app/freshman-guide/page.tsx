import Link from "next/link";
import type { Metadata } from "next";
import { CalendarDays, Gift, MessageCircle, Sparkles, Tent } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Split, Steps, Timeline } from "@/components/blocks";
import { pageMeta } from "@/components/pages/freshman/meta";

const PATH = "/freshman-guide";
const FOP = "https://osa.nus.edu.sg/freshman-orientation-programme/";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export const metadata: Metadata = pageMeta({
  label: "Freshman Guide",
  description: "The NUS orientation timeline for freshmen: camps, FOP, RAG & Flag, Student Life Fair and Supernova, with 2026 dates and links.",
  path: PATH,
  eyebrow: "Freshman",
});

const faq: FaqEntry[] = [
  { q: "What is FOP?", a: "The Freshman Orientation Programme, the camps and events that welcome new NUS students." },
  { q: "Who runs it?", a: "NUSSU leads FOP with support from the NUS Office of Student Affairs." },
  { q: "When are NUS FOPs held?", a: "Mostly June to August. The 2026 windows are in the camps table on this page." },
  { q: "Where do I find information on specific camps?", a: "On the NUS FOP page and on your faculty or hall's Instagram." },
];

export default function FreshmanGuidePage() {
  return (
    <GuidePage
      path={PATH}
      current="/freshman"
      crumbs={[{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Freshman guide" }]}
      hero={{
        eyebrow: "Freshman",
        title: "Freshman Guide",
        lead: "Orientation at NUS is a run of camps, a charity day, a fair and a concert from June to August. Here it is in order.",
        chips: ["Camps", "RAG & Flag", "Student Life Fair", "Supernova"],
        actions: [
          { label: "See the timeline", href: "#timeline" },
          { label: "Freshman page", href: "/freshman", variant: "outline" },
        ],
        image: PHOTOS.orientationTeam,
      }}
      facts={[
        { icon: CalendarDays, label: "Events in the 2026 programme", value: "88" },
        { icon: Tent, label: "Camps in 2026", value: "2 June to 7 August" },
        { icon: Sparkles, label: "Signature events run by NUSSU", value: "Three" },
        { icon: MessageCircle, label: "Stuck? Message on Instagram", value: "@mynussu" },
      ]}
      faq={faq}
      sources={[
        { label: "NUS Freshman Orientation Programme", href: FOP },
        { label: "NUSSU FOP Telegram channel", href: "https://t.me/nussufop" },
        { label: "NUS events Telegram channel", href: "https://t.me/nushappenings" },
      ]}
      related={[
        { label: "Freshman", href: "/freshman", text: "NUSSU's page for new students" },
        { label: "Halls", href: "/halls", text: "The six halls of residence" },
        { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
        { label: "Residential colleges", href: "/colleges", text: "CAPT, RC4, Tembusu, Ridge View and Acacia" },
        { label: "Open House", href: "/open-house", text: "Visit campus before you decide" },
        { label: "Freshman Orientation Programme", href: "/fop", text: "FOP at NUSSU" },
        { label: "Student support", href: "/student-support", text: "Who to turn to when you need help" },
        { label: "Clubs", href: "/clubs", text: "Plan your Student Life Fair visit" },
      ]}
      cta={{
        title: "Find your camp",
        text: "Filter the full 2026 event list by your faculty or hostel.",
        primary: { label: "NUS FOP page", href: FOP },
        secondary: { label: "NUS halls", href: "/halls" },
        image: PHOTOS.freshmanGift,
      }}
    >
      <Block id="fop">
        <Split
          image={PHOTOS.freshmenMascot}
          title="FOP"
          actions={[{ label: "NUS FOP page", href: FOP }]}
        >
          <p>
            NUSSU, the NUS Students&apos; Union, leads the Freshman Orientation Programme (FOP) with the Office of Student Affairs. It is one of the
            longest-running traditions at NUS and welcomes each new cohort through service, creativity and community. Camps run by faculties and hostels are the
            core of it, where you meet the people you will study and live with. On top sit three signature events run by NUSSU: RAG &amp; Flag, Student Life
            Fair and Supernova.
          </p>
          <p>
            The programme listed 88 events in 2026, from hostel camps to faculty camps to international student events. Filter the list on the{" "}
            <a href={FOP} {...ext}>
              NUS FOP page
            </a>{" "}
            by your faculty or hostel. The dates below are the 2026 programme (Class of 2030). Dates move a little every year, so confirm them there.
          </p>
        </Split>
      </Block>

      <Block id="timeline" title="Timeline" intro="The 2026 orientation season, in order.">
        <Timeline
          items={[
            { label: "June", title: "Register", text: "Register for your hostel camp or faculty camp and join the official Telegram channels (below)." },
            { label: "July", title: "Faculty and society camps", text: "Faculty and society camps, and Union Camp." },
            { label: "Late July", title: "Orientation Week", text: "Orientation Week camps for faculties, then hostels." },
            { label: "Early August", title: "Week 0 and Flag Day", text: "Week 0 camps for international students, and Flag Day." },
            { label: "8 August", title: "RAG Day" },
            { label: "12 to 13 August", title: "Student Life Fair" },
            { label: "14 August", title: "Supernova" },
          ]}
        />
        <Callout
          tone="info"
          icon={Gift}
          title="Freshman Welfare Gift"
          action={{ label: "Freshman Welfare Gift", href: "/work/freshman-welfare-gift", variant: "outline" }}
        >
          Later, the <Link href="/work/freshman-welfare-gift">Freshman Welfare Gift</Link> gives every freshman a free T-shirt when they show their NUS admin card.
        </Callout>
      </Block>

      <Block id="camps" title="Camps" intro="Camps are where most friendships start. In the 2026 programme the windows were:" tone="tint">
        <Timeline
          items={[
            { label: "2 to 12 June", title: "Hostels' Engagement Camps" },
            { label: "13 June to 6 July", title: "Faculty Club Camps and Societies and Interest Group Camps (academic)" },
            { label: "8 to 15 July", title: "Non-Faculty Club Camps and Societies and Interest Group Camps (non-academic)" },
            { label: "16 to 26 July", title: "Orientation Week (Faculty) Camps" },
            { label: "28 July to 2 August", title: "Orientation Week (Hostels) Camps" },
            { label: "3 to 7 August", title: "Week 0: International Student Camps" },
          ]}
        />
      </Block>

      <Block id="examples" title="Examples" intro="Examples from the 2026 list.">
        <FeatureGrid
          items={[
            { icon: Tent, title: "School of Computing Freshmen Finale Camp", chips: [{ label: "4 to 6 August", tone: "orange" }] },
            { icon: Tent, title: "Science Faculty Induction (SCI-FI) Camp", chips: [{ label: "3 to 6 August", tone: "orange" }] },
            {
              icon: Tent,
              title: "Temasek Hall Orientation Camp",
              chips: [{ label: "2 to 5 August", tone: "orange" }],
              href: "/halls/temasek",
              more: "Temasek Hall",
            },
            {
              icon: Tent,
              title: "LightHouse Freshmen Orientation Camp",
              chips: [{ label: "31 July to 2 August", tone: "orange" }],
              href: "/houses/lighthouse",
              more: "LightHouse",
            },
            {
              icon: Tent,
              title: "Tembusu Welcome Week",
              chips: [{ label: "30 July to 2 August", tone: "orange" }],
              href: "/colleges/tembusu",
              more: "Tembusu",
            },
          ]}
        />
      </Block>

      <Block id="union-camp" tone="tint">
        <Split
          reverse
          image={PHOTOS.unionCamp}
          title="Union Camp"
          actions={[{ label: "Union Camp", href: "/work/union-camp" }]}
        >
          <p>
            Union Camp, run by NUSSU, is one of the largest inter-faculty camps at NUS and builds friendships between students from different faculties. The 2025
            camp ran for three days, from 11 to 13 July, and the 2026 camp kept the same dates. See <Link href="/work/union-camp">Union Camp</Link>.
          </p>
        </Split>
      </Block>

      <Block id="orientation-weeks" title="Orientation weeks" intro="NUSSU's FOP channel listed these Orientation Week dates for 2026.">
        <FeatureGrid
          columns={2}
          tone="blue"
          items={[
            {
              icon: Tent,
              title: "Faculties",
              text: (
                <>
                  Arts, Business and the College of Design and Engineering Club, 20 to 23 July.
                  <br />
                  Computing and Science, 21 to 24 July.
                  <br />
                  NUS College Onboarding and Welcome (NOW!), 27 to 31 July.
                </>
              ),
            },
            {
              icon: Tent,
              title: "Hostels",
              text: (
                <>
                  King Edward VII, 28 to 30 July.
                  <br />
                  Acacia, 28 to 31 July.
                  <br />
                  Ridge View, 29 to 31 July.
                  <br />
                  Helix and Tembusu, 30 July to 2 August.
                  <br />
                  Temasek Hall, 2 to 5 August.
                </>
              ),
            },
          ]}
        />
        <Callout tone="info" title="Society and interest group camps">
          Society and interest group camps, such as the Economics Camp (29 June to 1 July) and the music groups&apos; programmes (18 to 19 July), have their own
          sign-ups.
        </Callout>
      </Block>

      <Block id="first-steps" title="First steps" intro="NUSSU's checklist for incoming freshmen in 2026, in order." tone="tint">
        <Steps
          columns={4}
          items={[
            { title: "Read up", text: "Start with the NUS Year One website and the First Year Guide." },
            {
              title: "Register",
              text: "Register as a student, which puts you in one of 16 colleges, faculties and schools, and complete the medical check-up registration.",
            },
            { title: "Find your people", text: "Find your faculty and societies, join your cohort chats and sign up for camps." },
            { title: "Join RAG & Flag", text: "Join RAG & Flag through a faculty or hostel." },
            {
              title: "Apply for housing",
              text: "Apply for on-campus accommodation, choosing among four housing models. The 2026 Round 1 window was 8 to 16 June and Round 2 was 17 June to 2 July.",
            },
            { title: "Check funding", text: "Check the financial support schemes on the NUSSU Resources page." },
            {
              title: "Finish T.H.E. courses",
              text: "Finish the compulsory T.H.E. courses: THE1001 A Culture of Respect and Consent, THE1002 Student Essentials and THE1008 Applied Generative AI.",
            },
            { title: "Come along", text: "Come to Student Life Fair and Supernova in your first weeks, and message @mynussu on Instagram if you are stuck." },
          ]}
        />
      </Block>

      <Block id="rag-and-flag">
        <Split
          image={PHOTOS.ragFlag}
          title="RAG & Flag"
          points={[
            <>
              <strong>Flag Day.</strong> Students collect donations from the public for the Community Chest, the fundraising and engagement arm of the National
              Council of Social Service. In 2026, faculties flagged on 25 July and hostels on 1 August, at about 120 locations.
            </>,
            <>
              <strong>RAG Day.</strong> Halls and faculty clubs show floats and performances to thank donors. In 2026 it was on 8 August at UTown Town Green.
            </>,
          ]}
          actions={[{ label: "RAG & Flag", href: "/work/rag-flag" }]}
        >
          <p>NUSSU RAG &amp; Flag is the charity event that has defined NUS orientation since 1958. It has two parts.</p>
          <p>You will usually take part through your faculty or hostel. Read more on the <Link href="/work/rag-flag">RAG &amp; Flag page</Link>.</p>
        </Split>
      </Block>

      <Block id="fair-and-concert" title="Fair and concert" tone="tint">
        <PhotoCards
          columns={2}
          items={[
            {
              image: PHOTOS.studentLifeFair,
              title: "Student Life Fair",
              chips: [{ label: "12 and 13 August 2026", tone: "orange" }],
              text: "Student Life Fair is where more than 200 student organisations set up booths: performing arts, culture, sports, service and interest groups. In 2026 it ran on 12 and 13 August at UTown. Plan your visit with the clubs guide.",
              href: "/work/student-life-fair",
              more: "Student Life Fair",
            },
            {
              image: PHOTOS.supernova,
              title: "Supernova",
              chips: [{ label: "14 August 2026", tone: "orange" }],
              text: "Supernova: Rising Star is an outdoor live music and dance concert of student performers. It is presented by the Office of Student Affairs and University Campus Infrastructure, and organised by NUSSU and the Cultural Activities Club. In 2026 it was on 14 August at UTown Green.",
              href: "/work/supernova",
              more: "Supernova",
            },
          ]}
        />
      </Block>

      <Block id="halls" title="Halls" intro="Many freshmen apply for a hall or college.">
        <PhotoCards
          items={[
            {
              image: PHOTOS.utown,
              title: "Halls guide",
              text: "If you want to live on campus, read the halls guide.",
              href: "/halls",
              more: "Halls guide",
            },
            {
              image: PHOTOS.utownDusk,
              title: "Colleges guide",
              text: "Read the colleges guide to compare the residential colleges.",
              href: "/colleges",
              more: "Colleges guide",
            },
            {
              image: PHOTOS.openHouse,
              title: "Open House",
              text: "You can also visit residential life booths at Open House.",
              href: "/open-house",
              more: "Open House",
            },
          ]}
        />
      </Block>

      <Block id="international" tone="tint">
        <Split
          reverse
          image={PHOTOS.orientationBeach}
          title="International"
          actions={[{ label: "NUS FOP page", href: FOP }]}
        >
          <p>
            International students have their own programme in Week 0 and a series of orientation sessions through August. In 2026 OSA listed &ldquo;Think
            Global, Connect Local&rdquo; (2 to 23 August) and a friendship-making and trail experience (1 to 22 August). Register on the{" "}
            <a href={FOP} {...ext}>
              NUS FOP page
            </a>
            .
          </p>
        </Split>
      </Block>

      <Block id="stay-in-touch" title="Stay in touch" intro="NUS FOP hub for events, the orientation journey and the FAQ.">
        <Channels
          items={[
            { kind: "web", label: "NUS FOP hub", value: "osa.nus.edu.sg", href: FOP },
            { label: "NUSSU FOP Telegram channel", value: "t.me/nussufop", href: "https://t.me/nussufop" },
            { label: "NUS events Telegram channel", value: "t.me/nushappenings", href: "https://t.me/nushappenings" },
            { label: "NUSSU on Instagram", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
            { label: "NUS Student Life on Instagram", value: "@nusstudentlife", href: "https://www.instagram.com/nusstudentlife/" },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
