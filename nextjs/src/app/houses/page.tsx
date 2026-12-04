import Link from "next/link";
import type { Metadata } from "next";
import { BedSingle, BookOpen, Building2, Home, UtensilsCrossed } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, FeatureGrid, GuidePage, PHOTOS, PhotoCards, Split, Stats, Steps } from "@/components/blocks";
import { pageMeta } from "@/components/pages/freshman/meta";
import { NUSSU_ABOUT, OSA_OPTIONS, plainIntro } from "@/content/halls";
import { houses } from "@/content/houses";
import { SITE_URL } from "@/lib/site";

const PATH = "/houses";

import { residenceLogo, residencePhotos } from "@/components/pages/media";
export const metadata: Metadata = pageMeta({
  label: "NUS Houses",
  description: "The four NUS Houses, Helix, LightHouse, Pioneer and Valour: how a House differs from a hall and a college, and how to apply.",
  path: PATH,
  eyebrow: "Freshman",
});

const faq: FaqEntry[] = [
  { q: "How many Houses does NUS have?", a: "Four: Helix, LightHouse, Pioneer and Valour." },
  { q: "Are Houses part of NUSSU?", a: "Yes. NUSSU has confirmed the four Houses as associate bodies, like the six halls and the five residential colleges." },
  { q: "Is there a meal plan?", a: "OSA lists no meal plan for Houses. Halls and colleges have a compulsory meal plan." },
  { q: "Who handles applications?", a: "The NUS Office of Student Affairs (OSA), not NUSSU." },
];

const pages = [
  { text: "New, with the tagline 'DNA that binds' and residents who help shape the House." },
  { text: "A home where connections thrive. Its freshmen camp ran from 31 July to 2 August 2026." },
  { text: "Pastoral care and a Peer Mentorship Programme for freshmen." },
  { text: "Beside the University Sports Centre, with a performance lab and a recovery lounge." },
];

export default function HousesPage() {
  return (
    <GuidePage
      path={PATH}
      current="/freshman"
      crumbs={[{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Houses" }]}
      hero={{
        eyebrow: "Freshman",
        title: "NUS Houses",
        lead: "NUS has four Houses: Helix, LightHouse, Pioneer and Valour. A House is a smaller home with single rooms and no meal plan.",
        chips: ["Four Houses", "Single rooms", "No meal plan"],
        actions: [
          { label: "See the Houses", href: "#houses" },
          { label: "NUS halls", href: "/halls", variant: "outline" },
        ],
        image: PHOTOS.utownDusk,
      }}
      facts={[
        { icon: Home, label: "NUS Houses", value: String(houses.length) },
        { icon: UtensilsCrossed, label: "Meal plan", value: "None" },
        { icon: BedSingle, label: "Rooms", value: "Single" },
        { icon: BookOpen, label: "Academic programme", value: "Optional" },
      ]}
      faq={faq}
      sources={[
        { label: "NUS OSA hostel options", href: OSA_OPTIONS },
        { label: "NUSSU About", href: NUSSU_ABOUT },
      ]}
      related={[
        { label: "Halls", href: "/halls", text: "The six halls of residence" },
        { label: "Colleges", href: "/colleges", text: "The five residential colleges" },
        { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
        { label: "Open House", href: "/open-house", text: "Meet residents and ask your questions" },
        { label: "About NUSSU", href: "/about", text: "Who the associate bodies are" },
        { label: "Student support", href: "/student-support", text: "Who to turn to when you need help" },
      ]}
      cta={{
        title: "Apply through OSA",
        text: "Hostel applications run through the NUS Office of Student Affairs.",
        primary: { label: "OSA hostel options", href: OSA_OPTIONS },
        secondary: { label: "NUS halls", href: "/halls" },
        image: PHOTOS.utown,
      }}
      schema={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "NUS Houses",
          itemListElement: houses.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: `${SITE_URL}/houses/${h.slug}` })),
        },
      ]}
    >
      <Block id="overview">
        <Split image={PHOTOS.nusSign} title="Overview">
          <p>
            The NUS Office of Student Affairs (OSA) lists four types of on-campus home: halls of residence, Houses, residential colleges and student
            residences. For Houses, OSA lists no meal plan, an optional academic programme, hostel activities, single rooms, common toilets and a mix of air-con
            and non air-con rooms.
          </p>
          <p>NUSSU has confirmed all four Houses as associate bodies, so they sit on the NUSSU Council with the six halls and five colleges.</p>
        </Split>
      </Block>

      <Block id="houses" title="Houses" intro="Open a House to see its facts, events and official links.">
        <PhotoCards
          columns={2}
          items={houses.map((h, i) => ({
            title: h.name,
            text: `${plainIntro(h.intro)} ${pages[i].text}`,
            image: residencePhotos(h.slug)[0],
            logo: residencePhotos(h.slug)[0] ? undefined : residenceLogo(h.name),
            chips: h.short === h.name ? ["House"] : ["House", h.short],
            href: `/houses/${h.slug}`,
            more: "House page",
          }))}
        />
      </Block>

      <Block id="at-a-glance" title="At a glance" tone="tint">
        <Stats
          items={[
            { value: "None", label: "Meal plan" },
            { value: "Optional", label: "Academic programme" },
            { value: "Single", label: "Rooms" },
          ]}
        />
      </Block>

      <Block id="choosing" title="Choosing" intro="Houses suit students who want a single room and no compulsory meal plan.">
        <FeatureGrid
          items={[
            {
              icon: Building2,
              title: "Houses",
              text: "Single rooms, no meal plan and an optional academic programme.",
            },
            {
              icon: Home,
              title: "Halls",
              text: "Compulsory meal plan, optional academic programme, single and double rooms.",
              href: "/halls",
              more: "Halls guide",
            },
            {
              icon: BookOpen,
              title: "Colleges",
              text: "Compulsory academic programme.",
              href: "/colleges",
              more: "Colleges guide",
            },
          ]}
        />
      </Block>

      <Block id="open-house">
        <Split reverse image={PHOTOS.openHouse} title="Open House" actions={[{ label: "Open House", href: "/open-house" }]}>
          <p>
            Visit during <Link href="/open-house">Open House</Link> and ask residents what a normal week looks like.
          </p>
        </Split>
      </Block>

      <Block id="applying" title="Applying" tone="tint" action={{ label: "OSA hostel options", href: OSA_OPTIONS }}>
        <Steps
          columns={2}
          items={[
            { title: "Check OSA's windows", text: "OSA runs hostel applications and publishes the windows, so use its page for current dates." },
            { title: "Visit Open House", text: "Ask residents what a normal week looks like." },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
