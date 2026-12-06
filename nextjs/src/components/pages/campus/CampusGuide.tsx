import Link from "next/link";
import { Bus, BookOpen, Building2, Clock, Coins, Mail, MapPin, ShieldCheck, Sofa, UtensilsCrossed } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, Split, Stats, Timeline } from "@/components/blocks";

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Campus Guide" }];

const faq: FaqEntry[] = [
  { q: "Where is YIH?", a: "On the Kent Ridge campus at 31 Lower Kent Ridge Road. NUSSU is on Level 4." },
  { q: "Can I walk in as a visitor?", a: "Visitors need a licensed student tour guide. See the Campus Tour page." },
  { q: "Is the Tourist Taskforce a paid role?", a: "Yes. NUSSU hires Student Associates for its Tourist Taskforce as a paid role." },
  {
    q: "Who can use the shuttle bus in August?",
    a: "From 3 to 21 August 2026, Internal Shuttle Bus access on weekdays from 8am to 2pm is restricted to NUS students, staff and authorised persons.",
  },
];

export function CampusGuide() {
  return (
    <GuidePage
      path="/campus-guide"
      current="/campus-life"
      crumbs={crumbs}
      hero={{
        eyebrow: "Campus Life",
        title: "NUS Campus Guide",
        lead: "NUS Kent Ridge is big. Find the places that NUSSU events and student life use, and the rules that apply to visitors.",
        chips: [{ label: "Kent Ridge", tone: "orange" }, "UTown", "Visitors"],
        actions: [
          { label: "Campus tour rules", href: "/campus-tour" },
          { label: "Yusof Ishak House", href: "/yusof-ishak-house" },
        ],
        image: PHOTOS.nusSign,
      }}
      facts={[
        { icon: MapPin, label: "NUSSU", value: "Yusof Ishak House, Level 4, 31 Lower Kent Ridge Road, Singapore 119077" },
        { icon: Sofa, label: "NUSSU Student Lounge", value: "Open to all students, 9am to 6pm" },
        { icon: BookOpen, label: "NUS Libraries", value: "Eight, six of them at Kent Ridge" },
        { icon: Mail, label: "Visitor centre", value: <a href="mailto:nussu.visitorcentre@u.nus.edu">nussu.visitorcentre@u.nus.edu</a> },
      ]}
      faq={faq}
      related={[
        { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "NUSSU on Level 4" },
        { label: "Campus tour", href: "/campus-tour", text: "Visitor rules and blackout dates", image: PHOTOS.campusSign },
        { label: "Events", href: "/events", text: "What happens at UTown" },
        { label: "Freshman", href: "/freshman", text: "Camps, orientation and the 2026 programme." },
        { label: "Clubs", href: "/clubs", text: "Find a group to join." },
        { label: "Get involved", href: "/get-involved", text: "Work with NUSSU." },
      ]}
      cta={{
        title: "Plan your visit",
        text: "Visitors may only tour the campus with a licensed student tour guide. Read the full notice before you come.",
        primary: { label: "Campus Tour page", href: "/campus-tour" },
        secondary: { label: "Email the visitor centre", href: "mailto:nussu.visitorcentre@u.nus.edu" },
        image: PHOTOS.utownDusk,
      }}
    >
      <Block id="address">
        <Split
          image={PHOTOS.yih}
          title="Address"
          chips={[{ label: "Level 4", tone: "orange", icon: Building2 }]}
          actions={[{ label: "Yusof Ishak House guide", href: "/yusof-ishak-house" }]}
        >
          <p>
            <strong>NUSSU:</strong> Yusof Ishak House, Level 4, 31 Lower Kent Ridge Road, Singapore 119077.
          </p>
          <p>
            Since the reopening on 15 October 2025, the old NUSSU Computer Lab is the NUSSU Student Lounge, open to all students from 9am to 6pm. See the{" "}
            <Link href="/yusof-ishak-house">Yusof Ishak House guide</Link> for what is inside the building.
          </p>
        </Split>
      </Block>

      <Block id="utown" tone="tint">
        <Split image={PHOTOS.utown} title="UTown" reverse actions={[{ label: "Events page", href: "/events" }]}>
          <p>University Town (UTown) hosts the big events. See them all on the <Link href="/events">Events page</Link>.</p>
        </Split>
        <FeatureGrid
          columns={4}
          items={[
            { title: "RAG Day", text: "At UTown Town Green.", href: "/work/rag-flag", more: "RAG & Flag" },
            { title: "Student Life Fair", text: "At UTown.", href: "/work/student-life-fair", more: "Student Life Fair" },
            { title: "Supernova", text: "At UTown Green.", href: "/work/supernova", more: "Supernova" },
            { title: "Open House", text: "At University Town.", href: "/open-house", more: "Open House" },
          ]}
        />
      </Block>

      <Block
        id="shuttle-bus"
        title="Shuttle bus"
        intro="Two periods in 2026 restrict the Internal Shuttle Bus (ISB) and UTown food courts to NUS students, staff and authorised persons. Passes may be checked."
      >
        <Timeline
          items={[
            { label: "3 to 21 August", title: "First period", text: "ISB access restricted on weekdays from 8am to 2pm; UTown food courts, including Fine Food and Flavours, on weekdays from 11am to 2pm." },
            { label: "28 September to 9 October", title: "Second period", text: "The same restrictions on the ISB and UTown food courts." },
          ]}
        />
        <FeatureGrid
          columns={2}
          tone="blue"
          items={[
            { icon: Bus, title: "Internal Shuttle Bus", text: "Weekdays, 8am to 2pm, in both periods." },
            { icon: UtensilsCrossed, title: "UTown food courts", text: "Including Fine Food and Flavours. Weekdays, 11am to 2pm, in both periods." },
          ]}
        />
        <Callout tone="info" title="This notice comes from the NUS Visitor Centre." action={{ label: "Campus Tour page", href: "/campus-tour", variant: "outline" }}>
          Read it in full on the Campus Tour page.
        </Callout>
      </Block>

      <Block id="libraries">
        <Split image={PHOTOS.library} title="Libraries" chips={[{ label: "8 libraries", tone: "orange" }, "6 at Kent Ridge"]} actions={[{ label: "Resources", href: "/resources" }]}>
          <p>
            NUS has eight libraries, six of them at Kent Ridge. NUS Libraries sets the opening hours, so check its pages before you go. Study and exam
            tips are on the <Link href="/resources">Resources page</Link>.
          </p>
        </Split>
      </Block>

      <Block id="visitors" title="Visitors" tone="tint">
        <FeatureGrid
          items={[
            {
              icon: ShieldCheck,
              title: "Licensed guides only",
              text: "Visitors may only tour the campus with a licensed student tour guide, either a Student Ambassador or a Student Docent.",
            },
            { icon: Clock, title: "Tour blackout dates", text: "In 2026 student-led tours were unavailable on 6 to 8 August and 12 to 14 August." },
            {
              icon: BookOpen,
              title: "Full notice",
              text: "Read the full notice, guidelines and downloads on the Campus Tour page.",
              href: "/campus-tour",
              more: "Campus Tour page",
            },
          ]}
        />
        <Channels items={[{ label: "NUSSU Visitor Centre", value: "nussu.visitorcentre@u.nus.edu", href: "mailto:nussu.visitorcentre@u.nus.edu" }]} />
      </Block>

      <Block id="tourist-taskforce">
        <Split
          image={PHOTOS.hawker}
          title="Tourist Taskforce"
          reverse
          chips={[{ label: "Paid role", tone: "orange", icon: Coins }, "$20 an hour"]}
          actions={[{ label: "Get involved", href: "/get-involved" }]}
        >
          <p>
            NUSSU runs a Tourist Taskforce of Student Associates, a paid role for current undergraduates at $20 an hour. They manage crowd flow at busy
            food courts, bus stops and shuttle buses, check passes at restricted areas and talk to private tour groups about campus policies.
          </p>
          <p>
            NUSSU hired again in June and July 2025. In 2026, the visitor rules apply in Semester 1 Weeks 1 to 2 and 7 to 8. See{" "}
            <Link href="/get-involved">Get involved</Link> for other ways to join the team.
          </p>
        </Split>
        <Stats
          items={[
            { value: "40", label: "Student Associates deployed in January 2025" },
            { value: "1,082", label: "Hours worked in January 2025" },
            { value: "52", label: "Student Associates recruited" },
            { value: "$20", label: "An hour, for current undergraduates" },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
