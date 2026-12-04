import Link from "next/link";
import type { Metadata } from "next";
import { Building2, CalendarDays, Clock, DoorOpen, HandHeart, History, MapPin, Users } from "lucide-react";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, PosterPanel } from "@/components/blocks";
import { SEO, seoMetadata } from "@/lib/seo";

const PATH = "/yih-reopening";
const YIH_SITE = "https://osa.nus.edu.sg/yih/";
const TELEGRAM = "https://t.me/nussufop";

// Framer uses the site default title here; a unique title is a deliberate UI fix.
export const metadata: Metadata = seoMetadata(PATH);

const CLUB_ROOM = "NUSSU Club Room, Level 4";
const COMPUTER_LAB = "NUSSU Computer Lab, Level 4";

export default function YihReopeningPage() {
  return (
    <GuidePage
      path={PATH}
      current={PATH}
      crumbs={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]}
      hero={{
        eyebrow: "15 October 2025",
        title: "NUSSU @YIH Reopening",
        lead: "Yusof Ishak House reopened as the home of student life at NUS. NUSSU marked the day on Level 4 with a history exhibit in the Club Room and two cell booths in the Computer Lab, from 11am to 6pm.",
        actions: [
          { label: "YIH main site", href: YIH_SITE },
          { label: "Telegram channel", href: TELEGRAM, variant: "outline" },
        ],
        image: {
          src: "/framer/e4AqMsAnK4ovrSR9fgdt9VMAM.png",
          alt: "Yusof Ishak House, its tiered concrete floors framed by trees",
          position: "center 40%",
        },
        photoTag: { label: "Yusof Ishak House", tone: "light", icon: MapPin },
      }}
      facts={[
        { icon: CalendarDays, label: "Date", value: "Wednesday, 15 October 2025" },
        { icon: Clock, label: "Time", value: "11am to 6pm" },
        { icon: Building2, label: "Building", value: "Yusof Ishak House, Level 4" },
        { icon: DoorOpen, label: "Rooms", value: "NUSSU Club Room and Computer Lab" },
      ]}
      sources={[
        { label: "Yusof Ishak House, NUS Office of Student Affairs", href: YIH_SITE },
        {
          label: "Yusof Ishak House reopens, NUS News",
          href: "https://news.nus.edu.sg/yusof-ishak-house-reopens-as-the-epicentre-of-student-life-at-nus/",
        },
      ]}
      related={[
        { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "The Union's home on campus" },
        { label: "History", href: "/history", text: "Where NUSSU comes from" },
        { label: "Events", href: "/events", text: "RAG & Flag, Supernova and more" },
        { label: "Welfare", href: "/welfare", text: "Free packs, gifts and workshops" },
      ]}
      cta={{
        title: "Visit Yusof Ishak House",
        text: "NUSSU's Club Room and Computer Lab are on Level 4. See what else is in the building and how to get there.",
        primary: { label: "Yusof Ishak House", href: "/yusof-ishak-house" },
        secondary: { label: "Campus Life", href: "/campus-life" },
        image: PHOTOS.studentsWalking,
      }}
    >
      <Block>
        <Callout tone="info" title="This event has passed">
          The reopening day was on 15 October 2025. For the building today and what is in it, see{" "}
          <Link href="/yusof-ishak-house">Yusof Ishak House</Link>.
        </Callout>
      </Block>

      <Block id="activities" title="Activities" intro="Three things to do on Level 4 on the day, one in the Club Room and two in the Computer Lab.">
        <FeatureGrid
          items={[
            {
              icon: History,
              chips: [{ label: CLUB_ROOM, tone: "soft", icon: MapPin }],
              title: "Blueprints of the Union: The People, The Moments, Our Legacy",
              text: "Step into the story of NUSSU: from its roots in student activism to its role today as the voice of all undergraduates. This history exhibit traces the milestones, faces, and defining moments that have shaped our Union through the decades.",
            },
            {
              icon: Users,
              chips: [{ label: COMPUTER_LAB, tone: "soft", icon: MapPin }],
              title: "NUSSU Student Life Cell Booth",
              text: "Get to know the heartbeat of campus life! Chat with our Student Life Cell members and discover how NUSSU brings student life to you, from Union Camp and Open House Student Village to RAG & Flag and Student Life Fair. Share what you'd love to see at future events and leave your mark on how we shape student life together.",
            },
            {
              icon: HandHeart,
              chips: [{ label: COMPUTER_LAB, tone: "soft", icon: MapPin }],
              title: "NUSSU Student Welfare Cell Booth",
              text: "Learn how NUSSU looks out for student well-being across NUS. Hear from our Welfare Cell members about ongoing initiatives and past projects that make campus life more supportive and inclusive. Then, put your knowledge to the test in our quick trivia game and stand to win small prizes!",
            },
          ]}
        />
      </Block>

      <Block id="keepsake" title="Keepsake" intro="Spotted Sunny waddling around campus? Here was your chance to take a little piece of him home.">
        <PosterPanel
          image={{
            src: "/framer/nmtSFiXkGhQZAC1fXjWBGhjCvmw.png",
            alt: "Poster: Collect a little Keepsake from Us, with Sunny the penguin mascot and the redemption steps",
          }}
          chip={{ label: "Redemption Booth, NUSSU Computer Lab", tone: "orange", icon: MapPin }}
          title="Collect a little keepsake from us"
          steps={[
            "Take part in all 3 interactive activities at the NUSSU Computer Lab.",
            <>
              Follow NUSSU on Instagram,{" "}
              <a href="https://www.instagram.com/mynussu/" target="_blank" rel="noopener">
                @mynussu
              </a>
              .
            </>,
            "Collect your gift at the Redemption Booth in the NUSSU Computer Lab.",
          ]}
        />
      </Block>

      <Block id="updates" title="Updates" intro="Where NUSSU and the building post news.">
        <Channels
          items={[
            { kind: "instagram", label: "NUSSU on Instagram", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
            { kind: "telegram", label: "NUSSU Telegram channel", value: "t.me/nussufop", href: TELEGRAM },
            { kind: "web", label: "Yusof Ishak House", value: "osa.nus.edu.sg/yih", href: YIH_SITE },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
