import Link from "next/link";
import type { Metadata } from "next";
import { HandHeart, Music, Store, Tent, DoorOpen } from "lucide-react";
import { Block, Callout, Channels, GuideFrame, LanyardHero, PHOTOS, PhotoCards, Schedule, type ScheduleGroup } from "@/components/blocks";
import { Breadcrumbs } from "@/components/ds";
import { FRESHMAN_FAQ } from "@/components/freshman/faq-data";
import { HUB_GUIDES } from "@/content/guides";
import { SEO, seoMetadata } from "@/lib/seo";

const PATH = "/freshman";
const ORIENTATION = "https://orientation.nus.edu.sg/";
const TELEGRAM = "https://t.me/nussufop";

export const metadata: Metadata = seoMetadata(PATH);

/** The 2026 orientation season: the camp windows, then the three NUSSU events. */
const SCHEDULE: ScheduleGroup[] = [
  {
    phase: "Camps",
    range: "June to August",
    items: [
      { date: "2 to 12 June", title: "Hostels' Engagement Camps", tags: ["Hostels"] },
      { date: "13 June to 6 July", title: "Faculty Club Camps & Societies and Interest Group Camps (Academic)", tags: ["Faculty clubs", "Societies"] },
      { date: "8 to 15 July", title: "Non-Faculty Club Camps & Societies and Interest Group Camps (Non-Academic)", tags: ["Clubs", "Interest groups"] },
      { date: "16 to 26 July", title: "Orientation Week (Faculty) Camps", tags: ["Faculties"] },
      { date: "28 July to 2 August", title: "Orientation Week (Hostels) Camps", tags: ["Hostels"] },
      { date: "3 to 7 August", title: "Week 0: International Student Camps", tags: ["International students"] },
    ],
  },
  {
    phase: "NUSSU events",
    range: "August",
    highlight: true,
    items: [
      { date: "8 August", title: "NUSSU RAG & Flag", place: "UTown Green", href: "/work/rag-flag", more: "RAG & Flag" },
      { date: "12 and 13 August", title: "NUSSU Student Life Fair", place: "UTown", href: "/work/student-life-fair", more: "Student Life Fair" },
      { date: "14 August", title: "Supernova", place: "UTown Green", href: "/work/supernova", more: "Supernova" },
    ],
  },
];

export default function FreshmanPage() {
  return (
    <GuideFrame
      path={PATH}
      current={PATH}
      crumbs={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]}
      hero={
        <LanyardHero
          eyebrow="NUS FOP 2026"
          title="Freshman"
          lead="Welcome to NUS! Discover student life, exciting events, and all the resources you need. Join us at the NUS Freshmen Orientation Programme 2026: live, learn and play, and find out how to get the best out of an NUS education."
          actions={[
            { label: "NUS orientation site", href: ORIENTATION },
            { label: "Telegram channel", href: TELEGRAM, variant: "outline" },
          ]}
          breadcrumbs={<Breadcrumbs items={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]} />}
        />
      }
      facts={[
        { icon: Tent, label: "Camps", value: "2 June to 7 August" },
        { icon: HandHeart, label: "RAG & Flag", value: "8 August, UTown Green" },
        { icon: Store, label: "Student Life Fair", value: "12 and 13 August, UTown" },
        { icon: Music, label: "Supernova", value: "14 August, UTown Green" },
      ]}
      faq={FRESHMAN_FAQ.map((f) => ({ q: f.q.trim(), a: f.a, text: f.a }))}
      related={HUB_GUIDES[PATH]}
      relatedTitle="Guides"
      relatedCount={8}
      cta={{
        title: "Find your camp",
        text: "Filter every 2026 camp by faculty, hostel or club and find its sign-up link on the NUS orientation site.",
        primary: { label: "NUS orientation site", href: ORIENTATION },
        secondary: { label: "FOP finder", href: "/fop" },
        image: PHOTOS.orientationTeam,
      }}
    >
      <Block id="key-events" title="Key events" intro="Three NUSSU events close the orientation season, all in University Town.">
        <PhotoCards
          items={[
            {
              title: "NUSSU RAG & Flag",
              image: { src: "/framer/um32whgjBS0196lLS73StU8Xlc.png", alt: "RAG Day performers in colourful costumes on stage" },
              chips: [{ label: "8 August", tone: "orange" }],
              meta: "UTown Green",
              text: "The NUSSU RAG and Flag event encourages the NUS community to contribute towards improving the welfare of the needy and less privileged.",
              href: "/work/rag-flag",
              more: "About RAG & Flag",
            },
            {
              title: "Student Life Fair",
              image: { src: "/framer/cOBaT1VsB34KtIXn4UPhmulwNs.png", alt: "A student striking a gong at a club booth at the Student Life Fair" },
              chips: [{ label: "12 and 13 August", tone: "orange" }],
              meta: "UTown",
              text: "SLF is the perfect opportunity for you to explore over 200 CCAs and various student groups.",
              href: "/work/student-life-fair",
              more: "About Student Life Fair",
            },
            {
              title: "Supernova",
              image: PHOTOS.supernova,
              chips: [{ label: "14 August", tone: "orange" }],
              meta: "UTown Green",
              text: "An annual outdoor music and dance event, organised by NUSSU with the Cultural Activities Club.",
              href: "/work/supernova",
              more: "About Supernova",
            },
          ]}
        />
      </Block>

      <Block id="schedule" title="Schedule" intro="The 2026 orientation season, from the first hostel camps to Supernova. Dates differ by camp, so check yours on the NUS orientation site.">
        <Schedule groups={SCHEDULE} />
      </Block>

      <Block id="updates" title="Updates" intro="Where NUSSU and NUS post camp news, sign-ups and changes.">
        <Channels
          columns={3}
          items={[
            { kind: "telegram", label: "NUSSU FOP channel", value: "t.me/nussufop", href: TELEGRAM },
            { kind: "instagram", label: "NUSSU on Instagram", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
            { kind: "web", label: "NUS orientation", value: "orientation.nus.edu.sg", href: ORIENTATION },
          ]}
        />
        <Callout
          tone="info"
          icon={DoorOpen}
          title="Open House Student Village"
          action={{ label: "Open House", href: "/open-house", variant: "outline" }}
        >
          Join us at the NUS Open House Student Village in March. NUSSU, faculty clubs, halls and residences run booths where returning students explain their
          camps. Plan your visit on the <Link href="/open-house">Open House page</Link>.
        </Callout>
      </Block>
    </GuideFrame>
  );
}
