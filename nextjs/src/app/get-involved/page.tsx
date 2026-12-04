import Link from "next/link";
import type { Metadata } from "next";
import { Banknote, CalendarClock, Handshake, HeartHandshake, Home, Landmark, Tent, Users, UsersRound } from "lucide-react";
import { FEEDBACK_URL } from "@/components/shell/data";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { faqEntries } from "@/components/pages/about/rich";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, Split, Steps } from "@/components/blocks";

const PATH = "/get-involved";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "Get involved" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Get Involved"),
  description: "Get involved with NUSSU: committees, Union Camp and Supernova, constituent clubs, volunteering, halls and funded student projects.",
  path: PATH,
  ogTitle: "Get Involved",
  section: "About",
});

const faq = faqEntries([
  { q: "Where do I hear about recruitment?", a: "Each committee announces its calls on Instagram: @nussuwelfare, @nusstudentlife, @nussubizcom, @nussuisr and @nussutheridge. NUSSU's main accounts are @mynussu on Instagram and t.me/nushappenings on Telegram. See [Committees](/committees)." },
  { q: "How do I become an Exco Representative?", a: "Through your faculty club or non-faculty club. Each club runs nominations and elections for its management committee and its NUSSU Exco Rep, usually in August and September. Watch your club's channels, and see [Committees](/committees)." },
  { q: "Who can join NUSSU?", a: "Union membership is for full-time undergraduates under NUS Regulation 9. See the [FAQ](/faq) for how membership works." },
  { q: "Is there a paid role?", a: "Yes. The NUSSU Tourist Taskforce hires Student Associates, a paid role. See the [Campus guide](/campus-guide)." },
  { q: "How do I start my own project?", a: "Student groups can apply for Council Funding and Space Credits. See [Funding](/funding)." },
]);

export default function GetInvolvedPage() {
  return (
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      hero={{
        eyebrow: "About",
        title: "Get Involved",
        lead: "NUSSU is run by students, and every year it needs more. Here are the ways in.",
        chips: ["Committees", "Camps", "Clubs", "Volunteering", "Funding"],
        actions: [
          { label: "See the committees", href: "/committees" },
          { label: "Student Life Fair", href: "/work/student-life-fair", variant: "outline" },
        ],
        image: PHOTOS.recruitment,
        photoTag: { label: "Run by students", tone: "light" },
      }}
      facts={[
        { icon: CalendarClock, label: "Student Life Cell 26/27", value: "Closes 13 December 2026" },
        { icon: CalendarClock, label: "BizCom", value: "Closes 10 December 2026" },
        { icon: Tent, label: "Union Camp", value: "11 to 13 July in 2025 and 2026" },
        { icon: Banknote, label: "Student Associate", value: "Paid, $20 an hour" },
      ]}
      faq={faq}
      related={[
        { label: "Committees", href: "/committees", text: "What each NUSSU committee does." },
        { label: "Student Life Fair", href: "/work/student-life-fair", text: "Meet student organisations in person." },
        { label: "About NUSSU", href: "/about", text: "Roles, funds and constituent clubs." },
        { label: "Freshman guide", href: "/freshman-guide", text: "Orientation and your first weeks." },
      ]}
      cta={{
        title: "See the committees",
        text: "Find the call for the next term.",
        primary: { label: "Committees", href: "/committees" },
        secondary: { label: "About NUSSU", href: "/about" },
        image: PHOTOS.workshop,
      }}
    >
      <Block id="how-to-join" title="How to join" intro="Every team runs its own call, so the route depends on the team.">
        <Steps
          columns={4}
          items={[
            { title: "Pick a way in", text: "Committees, camps, clubs, volunteering, halls or your own project. See the ways below." },
            { title: "Follow the call", text: "Each committee announces its calls on Instagram. NUSSU's main accounts are @mynussu and t.me/nushappenings." },
            { title: "Apply early", text: "Student Life Cell and BizCom both read applications as they arrive." },
            { title: "Ask NUSSU", text: "Write to the relevant secretary on the About page, or use the feedback form." },
          ]}
        />
      </Block>

      <Block id="ways-in" title="Ways in" tone="tint">
        <FeatureGrid
          items={[
            {
              icon: UsersRound,
              title: "Committees",
              text: "NUSSU's committees take new members each year. The Student Life Cell is recruiting for 2026/27 until 13 December 2026, and BizCom until 10 December 2026. Both work on a rolling basis.",
              href: "/committees",
              more: "Committees",
            },
            {
              icon: Tent,
              title: "Union Camp",
              text: "One of the largest inter-faculty camps at NUS, held from 11 to 13 July in 2025 and 2026. NUSSU calls for an organising committee and for group leaders, and in 2025 sign-ups closed early because so many freshmen joined.",
              href: "/work/union-camp",
              more: "Union Camp",
            },
            {
              icon: Users,
              title: "Clubs",
              text: "Every faculty has a constituent club with its own committee, and four more are open to everyone: Sports, Cultural Activities, Community Service and the Political Association.",
              href: "/clubs",
              more: "Clubs",
            },
            {
              icon: HeartHandshake,
              title: "Volunteering",
              text: "The Students' Community Service Club runs regular volunteering programmes and special projects. Through RAG & Flag, close to 2,400 students flagged in 2026 for 16 social service agencies.",
              href: "/clubs/community-service",
              more: "Volunteer",
            },
            {
              icon: Home,
              title: "Halls, Houses and colleges",
              text: "Halls, Houses and colleges run their own committees, camps and games.",
              href: "/halls",
              more: "Halls",
            },
            {
              icon: Handshake,
              title: "Run a project",
              text: "Student groups can apply for Council Funding (up to $1,500) and Space Credits to run their own projects.",
              href: "/funding",
              more: "Funding",
            },
          ]}
        />
      </Block>

      <Block id="open-now" title="Open now">
        <FeatureGrid
          columns={2}
          items={[
            {
              icon: CalendarClock,
              title: "Student Life Cell 26/27",
              chips: [{ label: "Closes 13 December 2026, 23:59", tone: "orange" }],
              text: "The roles list and the form are on @nusstudentlife on Instagram. Applications are read as they arrive, so apply early.",
              href: "https://www.instagram.com/nusstudentlife/",
              more: "@nusstudentlife",
            },
            {
              icon: CalendarClock,
              title: "BizCom",
              chips: [{ label: "Closes 10 December 2026, 23:59", tone: "orange" }],
              text: "Main committee roles (Secretary-Treasurer, Corporate Partnership Head, Publicity Head and Strategic Relations Head) and executive roles. Applications are read as they arrive, so apply early.",
              href: "https://www.instagram.com/nussubizcom/",
              more: "@nussubizcom",
            },
          ]}
        />
        <Callout tone="info" icon={Landmark} title="Other teams">
          Other teams have their own windows, most of them in August: ISR (International Students&apos; Relations) and The Ridge, which close at the end of August, and the Student Welfare Cell, whose Exco applications closed on 25 October 2026. See <Link href="/committees">Committees</Link>.
        </Callout>
      </Block>

      <Block id="exco-reps" tone="tint">
        <Split
          image={PHOTOS.studentLifeFair}
          title="Exco reps"
          points={[
            "Each faculty club and non-faculty club sends Exco Representatives to NUSSU.",
            "They serve the undergraduates in their portfolio and link their club to the Exco.",
            "The elections run through your own club's pages and channels in August and September.",
            "The Students' Sports Club, for example, opened nominations for its management committee and for its NUSSU Exco Rep together on 12 August 2026.",
          ]}
          actions={[{ label: "Clubs", href: "/clubs" }]}
        >
          <p>
            NUSSU holds a Sharing Session &amp; Coffee Chat each August to explain the roles and how the elections work. The 2026 session was on 12 August in Yusof Ishak House. See <Link href="/clubs">Clubs</Link> for the 14 constituent clubs.
          </p>
        </Split>
      </Block>

      <Block id="paid-role">
        <Split
          reverse
          image={PHOTOS.campusSign}
          title="Paid role"
          chips={[{ label: "$20 an hour", tone: "orange" }]}
          points={[
            "In January 2025, 40 were deployed for 1,082 hours, and 52 were recruited.",
            "They manage crowd flow at busy food courts, bus stops and shuttle buses.",
            "They check passes at restricted areas and talk to private tour groups about campus policies.",
            "NUSSU hired again in June and July 2025.",
          ]}
          actions={[{ label: "Campus guide", href: "/campus-guide" }]}
        >
          <p>
            NUSSU also hires Student Associates for its Tourist Taskforce, a paid role at $20 an hour. See the <Link href="/campus-guide">Campus guide</Link> for the visitor rules.
          </p>
        </Split>
      </Block>

      <Block id="contact" title="Contact" intro={<>Write to the relevant secretary on the <Link href="/about">About page</Link>, or use the feedback form.</>} tone="tint">
        <Channels
          columns={4}
          items={[
            { label: "NUSSU", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
            { label: "Events channel", value: "t.me/nushappenings", href: "https://t.me/nushappenings" },
            { label: "Student Life", value: "@nusstudentlife", href: "https://www.instagram.com/nusstudentlife/" },
            { label: "Student Welfare", value: "@nussuwelfare", href: "https://www.instagram.com/nussuwelfare/" },
            { label: "BizCom", value: "@nussubizcom", href: "https://www.instagram.com/nussubizcom/" },
            { label: "ISR", value: "@nussuisr", href: "https://www.instagram.com/nussuisr/" },
            { label: "The Ridge", value: "@nussutheridge", href: "https://www.instagram.com/nussutheridge/" },
            { kind: "form", label: "Feedback form", value: "In the footer of every page", href: FEEDBACK_URL },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
