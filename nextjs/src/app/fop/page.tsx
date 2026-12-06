import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, CalendarDays, ClipboardList, GraduationCap, Globe2, Home, Library, MessageCircle, MonitorSmartphone, Sparkles, Tent, Users } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, BodyText, Channels, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Timeline } from "@/components/blocks";
import { seoMetadata } from "@/lib/seo";

const PATH = "/fop";
const FOP = "https://osa.nus.edu.sg/freshman-orientation-programme/";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export const metadata: Metadata = seoMetadata(PATH);

const faq: FaqEntry[] = [
  { q: "What is FOP?", a: "The Freshman Orientation Programme: the camps and events that welcome new NUS students from June to August." },
  { q: "Who runs FOP?", a: "NUSSU leads FOP with support from the NUS Office of Student Affairs. Faculty clubs, halls, colleges and Houses run their own camps." },
  { q: "How do I find my camp?", a: "Filter the full event list on the NUS FOP page by your faculty or hostel, and follow your faculty club or hall on Instagram." },
  { q: "Where do I get updates?", a: "Join the NUSSU FOP Telegram channel, t.me/nussufop." },
];

export default function FopPage() {
  return (
    <GuidePage
      path={PATH}
      current="/freshman"
      crumbs={[{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "FOP" }]}
      hero={{
        eyebrow: "Freshman",
        title: "NUS FOP",
        lead: "The Freshman Orientation Programme is a run of camps and events from June to August that welcomes each new NUS cohort. NUSSU leads it with the Office of Student Affairs.",
        chips: [{ label: "2026 programme", tone: "orange" }, "Camps", "RAG & Flag", "Supernova"],
        actions: [
          { label: "Find your camp", href: FOP },
          { label: "Freshman guide", href: "/freshman-guide", variant: "outline" },
        ],
        image: PHOTOS.freshmenMascot,
      }}
      facts={[
        { icon: CalendarDays, label: "Events in the 2026 programme", value: "88" },
        { icon: Tent, label: "Camps in 2026", value: "2 June to 7 August" },
        { icon: Sparkles, label: "Signature events run by NUSSU", value: "Three" },
        { icon: MessageCircle, label: "Updates", value: <a href="https://t.me/nussufop">t.me/nussufop</a> },
      ]}
      faq={faq}
      sources={[
        { label: "NUS Freshman Orientation Programme", href: FOP },
        { label: "NUSSU FOP Telegram channel", href: "https://t.me/nussufop" },
      ]}
      related={[
        { label: "Freshman guide", href: "/freshman-guide", text: "The full orientation timeline" },
        { label: "Clubs", href: "/clubs", text: "Faculty clubs and their camps" },
        { label: "Halls", href: "/halls", text: "The six halls of residence" },
        { label: "Freshman", href: "/freshman", text: "NUSSU's page for new students", image: PHOTOS.freshmanGift },
      ]}
      cta={{
        title: "Find your camp",
        text: "Filter the full 2026 event list by your faculty or hostel on the NUS FOP page.",
        primary: { label: "NUS FOP page", href: FOP },
        secondary: { label: "Freshman guide", href: "/freshman-guide" },
        image: PHOTOS.orientationTeam,
      }}
    >
      <Block id="camps" title="Camps" intro="Camps are the core of FOP, where you meet the people you will study and live with. In the 2026 programme the windows were:">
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

      <Block id="by-group" title="Camps by group" intro="Who runs the camp you can join depends on your faculty and where you live." tone="tint">
        <FeatureGrid
          columns={4}
          items={[
            { icon: Users, title: "Faculty clubs", text: "Faculty camps and Orientation Week camps.", href: "/clubs" },
            { icon: Home, title: "Halls", text: "Engagement and Orientation Week camps for each hall.", href: "/halls" },
            { icon: GraduationCap, title: "Residential colleges", text: "Camps for CAPT, RC4, Tembusu, Ridge View and Acacia.", href: "/colleges" },
            { icon: Globe2, title: "International students", text: "Week 0 camps from 3 to 7 August.", href: FOP },
          ]}
        />
      </Block>

      <Block id="signature-events" title="Signature events" intro="Three events run by NUSSU close the orientation season.">
        <PhotoCards
          items={[
            { title: "RAG & Flag", text: "Flag Day fundraising, then RAG Day on 8 August.", href: "/work/rag-flag", image: PHOTOS.ragFlag },
            { title: "Student Life Fair", text: "Club booths on 12 and 13 August.", href: "/work/student-life-fair", image: PHOTOS.studentLifeFair },
            { title: "Supernova", text: "The concert on 14 August.", href: "/work/supernova", image: PHOTOS.supernova },
          ]}
        />
      </Block>

      <Block id="academic" title="Academic essentials" intro="Set these up before classes start." tone="tint">
        <FeatureGrid
          columns={3}
          items={[
            { icon: ClipboardList, title: "Degree requirements", text: "The courses and units your degree needs.", href: "https://www.nus.edu.sg/registrar/academic-activities/degree-requirements" },
            { icon: CalendarDays, title: "Course registration", text: "How and when to register for courses and tutorials.", href: "https://www.nus.edu.sg/registrar/academic-activities/course-registration" },
            { icon: BookOpen, title: "Examinations", text: "Exam timetables, venues and results.", href: "https://www.nus.edu.sg/registrar/academic-activities/examinations" },
            { icon: MonitorSmartphone, title: "EduRec", text: "Your student record, fees and registration.", href: "https://myedurec.nus.edu.sg/" },
            { icon: GraduationCap, title: "Canvas", text: "Course pages, files and submissions.", href: "https://canvas.nus.edu.sg/" },
            { icon: Library, title: "NUS Libraries", text: "Study spaces, loans and databases.", href: "https://www.nus.edu.sg/nuslibraries" },
          ]}
        />
        <BodyText>
          <p>
          The <Link href="/academic-calendar">academic calendar</Link> lists semester dates, Recess Week and exams.
          </p>
        </BodyText>
      </Block>

      <Block id="updates" title="Updates">
        <Channels
          columns={3}
          items={[
            { kind: "telegram", label: "NUSSU FOP", value: "t.me/nussufop", href: "https://t.me/nussufop" },
            { kind: "telegram", label: "NUS Office of Student Affairs", value: "t.me/osagram", href: "https://t.me/osagram" },
            { kind: "instagram", label: "NUSSU", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
          ]}
        />
        <BodyText>
          <p>
          Camp details and sign-ups are on the{" "}
          <a href={FOP} {...ext}>
            NUS FOP page
          </a>
          .
          </p>
        </BodyText>
      </Block>
    </GuidePage>
  );
}
