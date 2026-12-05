import { Bus, CalendarX, Compass, FileText, Footprints, GraduationCap, Mail, MonitorPlay, Palette, Scale, ShieldAlert, UtensilsCrossed } from "lucide-react";
import type { FaqEntry } from "@/components/ds";
import { campusMetadata } from "@/components/pages/campus/meta";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, Points, Timeline } from "@/components/blocks";

/* Content from the NUS UCI Visitor Centre campus tour page (https://uci.nus.edu.sg/campus-tour/). */

const PATH = "/campus-tour";
const BOOK = "https://uci.nus.edu.sg/campus-tour/student-led-guided-tours/";
const AMBASSADORS = "https://uci.nus.edu.sg/student-led-guided-tours/";
const VIRTUAL = "https://nus.edu.sg/oam/nus-experience/virtual-tour";
const OPEN_HOUSE = "https://nus.edu.sg/openhouse/home";
const SCALE = "https://scale.nus.edu.sg/home/youth";
const GUIDELINES_PDF = "https://uci.nus.edu.sg/wp-content/uploads/2026/08/VisitGuidelines_13082026.pdf";
const FAQ_PDF = "https://uci.nus.edu.sg/wp-content/uploads/2024/12/2024-24-12-FAQ_CampusTour.pdf";
const TERMS_PDF = "https://uci.nus.edu.sg/wp-content/uploads/2024/12/NUS-Terms-and-Conditions-Campus-Tour_271224.pdf";
const CANVA = "https://canva.link/0q8pdnuvrzyh203";
const EMAIL = "nussu.visitorcentre@u.nus.edu";

export const metadata = campusMetadata({
  title: "NUS Campus Tours: Booking, Blackout Dates, Rules",
  description:
    "Book a student-led NUS campus tour, check the 2026 blackout dates and access restrictions, and read the visiting guidelines, FAQ and terms before you come.",
  path: PATH,
  ogTitle: "NUS Campus Tours",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Campus Life", href: "/campus-life" }, { label: "Campus Tour" }];

const faq: FaqEntry[] = [
  {
    q: "Can I walk around NUS on my own?",
    a: "Visitors are only allowed to visit the campus with a licensed student tour guide (a Student Ambassador or a Student Docent). Tours without one are prohibited.",
  },
  { q: "When are there no campus tours in 2026?", a: "Student-led guided tours are not available from 6 to 8 August 2026 and from 12 to 14 August 2026." },
  {
    q: "Can visitors take the shuttle bus or eat at the UTown food courts?",
    a: "From 3 to 21 August 2026 and from 28 September to 9 October 2026, on weekdays, the Internal Shuttle Buses are for NUS students, staff and authorised persons from 8am to 2pm, and the UTown food courts from 11am to 2pm.",
  },
  { q: "Who do I contact about a campus tour?", a: `Email ${EMAIL}.` },
];

export default function CampusTourPage() {
  return (
    <GuidePage
      path={PATH}
      current="/campus-life"
      crumbs={crumbs}
      hero={{
        eyebrow: "Campus Life",
        title: "NUS Campus Tours",
        lead: "Learn about our rich heritage, explore our tree-lined campus and immerse yourself in the dynamic student life of Singapore's flagship university. Whether virtually or in-person, NUS provides a plethora of opportunities to experience our vibrant campus and academic offerings firsthand.",
        chips: [{ label: "Guided tours only", tone: "orange" }, "Virtual tour", "Open House"],
        actions: [
          { label: "Book a tour", href: BOOK },
          { label: "Visiting guidelines", href: "#guidelines", variant: "outline" },
        ],
        image: PHOTOS.campusSign,
      }}
      facts={[
        { icon: CalendarX, label: "No tours", value: "6 to 8 and 12 to 14 August 2026" },
        { icon: ShieldAlert, label: "Access restricted", value: "3 to 21 August and 28 September to 9 October 2026" },
        { icon: Footprints, label: "Visitors", value: "Only with a licensed student tour guide" },
        { icon: Mail, label: "Enquiries", value: <a href={`mailto:${EMAIL}`}>{EMAIL}</a> },
      ]}
      faq={faq}
      related={[
        { label: "Campus guide", href: "/campus-guide", text: "Find your way around NUS" },
        { label: "Open House", href: "/open-house", text: "The yearly campus day" },
        { label: "Yusof Ishak House", href: "/yusof-ishak-house", text: "NUSSU on Level 4" },
        { label: "Campus Life", href: "/campus-life", text: "Events and student groups" },
      ]}
      sources={[{ label: "NUS Visitor Centre: Campus Tour", href: "https://uci.nus.edu.sg/campus-tour/" }]}
      cta={{
        title: "Book a tour",
        text: "Student Ambassador-led tours are open for booking.",
        primary: { label: "Book a tour", href: BOOK },
        secondary: { label: "Email the visitor centre", href: `mailto:${EMAIL}` },
        image: PHOTOS.utownDusk,
      }}
    >
      <Block
        id="notice"
        title="Important notice"
        intro="Please note the following blackout dates for campus tours due to events involving high student participation and increased traffic. All student-led guided tours will not be available on the dates below."
      >
        <Timeline
          items={[
            { label: "6 to 8 Aug 2026", title: "No student-led guided tours" },
            { label: "12 to 14 Aug 2026", title: "No student-led guided tours" },
            { label: "3 to 21 Aug 2026", title: "Access restricted period", text: "Shuttle bus and UTown food court access is restricted (below)." },
            { label: "28 Sep to 9 Oct 2026", title: "Access restricted period", text: "Shuttle bus and UTown food court access is restricted (below)." },
          ]}
        />
        <FeatureGrid
          columns={2}
          items={[
            {
              icon: Bus,
              title: "Internal Shuttle Buses",
              text: "Access will be restricted to only NUS students, staff and authorised persons from Mondays to Fridays from 8am to 2pm. Checks may be conducted for NUS-approved passes.",
            },
            {
              icon: UtensilsCrossed,
              title: "UTown food courts",
              text: "Access to UTown Food Courts including Fine Food and Flavours will be strictly restricted to only NUS students, staff and authorised persons from Mondays to Fridays from 11am to 2pm. Checks may be conducted for NUS-approved passes at the entrances of these food courts.",
            },
          ]}
        />
        <Callout tone="alert" title="Visitors need a licensed student tour guide" action={{ label: "Book a tour", href: AMBASSADORS }}>
          Visitors are only allowed to visit the campus with the accompaniment of a licensed student tour guide. Tours not accompanied by licensed student tour guides (Student Ambassador or Student Docents) are prohibited. Student Ambassador-led tours are currently available for booking.
        </Callout>
      </Block>

      <Block id="ways-to-visit" title="Ways to experience NUS" tone="tint">
        <FeatureGrid
          columns={4}
          items={[
            { icon: Footprints, title: "Student-led Guided Tours", text: "Book a tour", href: BOOK },
            { icon: MonitorPlay, title: "NUS Virtual Tour", text: "Explore online", href: VIRTUAL },
            { icon: GraduationCap, title: "NUS Open House", text: "Learn more", href: OPEN_HOUSE },
            { icon: Compass, title: "SCALE Youth Programmes", text: "Learn more", href: SCALE },
          ]}
        />
      </Block>

      <Block
        id="guidelines"
        title="Visiting guidelines"
        intro="Get more essential information on access points, parking, and visitor protocols to ensure a hassle-free experience on campus."
        action={{ label: "Find out more", href: GUIDELINES_PDF }}
      >
        <Points
          columns={2}
          items={[
            "Please avoid interfering with ongoing student activities and refrain from taking photos or videos of students without their permission.",
            "Be mindful of oncoming traffic. Do not obstruct driveways, roads, or pedestrian crossings, and refrain from standing or posing in these areas for photo taking.",
          ]}
        />
      </Block>

      <Block id="documents" title="Documents" intro="Please review the following before your visit." tone="tint">
        <FeatureGrid
          columns={4}
          items={[
            { icon: FileText, title: "Campus Tour FAQ", text: "PDF, frequently asked questions", href: FAQ_PDF },
            { icon: Scale, title: "Terms & Conditions", text: "PDF, campus tour", href: TERMS_PDF },
            { icon: FileText, title: "Visit Guidelines", text: "PDF, access, parking and protocols", href: GUIDELINES_PDF },
            { icon: Palette, title: "Visit Guidelines (Canva)", text: "Interactive, view online", href: CANVA },
          ]}
        />
      </Block>

      <Block id="enquiries" title="Enquiries">
        <Channels columns={2} items={[{ kind: "email", label: "Campus tour enquiries", value: EMAIL, href: `mailto:${EMAIL}` }]} />
      </Block>
    </GuidePage>
  );
}
