import type { Metadata } from "next";
import { Block, GuidePage, LinkPills, PHOTOS, PhotoCards, PostList, type CardItem } from "@/components/blocks";
import { HUB_GUIDES } from "@/content/guides";
import { latestPosts } from "@/content/blog";
import { SEO, seoMetadata } from "@/lib/seo";

const PATH = "/resources";
const FOLDER = "https://nusu-my.sharepoint.com/:f:/r/personal/scb00175_u_nus_edu/Documents/46th%20NUSSU%20Finance/Student%20Accessible%20-%2046th%20NUSSU%20Fundings";

export const metadata: Metadata = seoMetadata(PATH);

const F = (file: string) => ({ src: `/framer/${file}`, alt: "" });

const SERVICES: CardItem[] = [
  {
    title: "Resilience Fund",
    logo: F("RXr0ONrulxE4mFFubdUl2srRFAs.png"),
    chips: [{ label: "Fund", tone: "soft" }],
    text: "Up to $400 for online course certifications.",
    href: `${FOLDER}/Resilience%20Fund?csf=1&web=1&e=z11R82`,
    more: "Open folder",
  },
  {
    title: "Space Credit",
    logo: F("eh5visaYBpONE6CaCChL8mOZ4x4.png"),
    chips: [{ label: "Fund", tone: "soft" }],
    text: "Eases the cost of booking venues for student groups.",
    href: `${FOLDER}/Space%20Credit?csf=1&web=1&e=ShKjc4`,
    more: "Open folder",
  },
  {
    title: "Council Funding",
    logo: F("ulz1ajlgeffmi2UI0dtMTZfMN8.png"),
    chips: [{ label: "Fund", tone: "soft" }],
    text: "Up to $1,500 for student-led initiatives.",
    href: `${FOLDER}/Council%20funding?csf=1&web=1&e=mmJPpd`,
    more: "Open folder",
  },
  {
    title: "Students' Fund",
    logo: F("KyocS81SLWN52YSWDUjzXm38a8.png"),
    chips: [{ label: "Fund", tone: "soft" }],
    text: "$300 to $1,000 in financial support for students.",
    href: `${FOLDER}/Students%27%20Fund?csf=1&web=1&e=iRCGVG`,
    more: "Open folder",
  },
  {
    title: "Publicity Request",
    logo: F("rzvU5DrVnV8oFynwoMBUWK5c.png"),
    chips: [{ label: "Form", tone: "blue" }],
    text: "Request form for publicity from NUSSU.",
    href: "https://forms.office.com/Pages/ResponsePage.aspx?id=Xu-lWwkxd06Fvc_rDTR-gnQf1jdn-oNNuI1ZYSNB3CpUOE40TERGUDhMTzM4NlFaWVVFNk8zTkxBMi4u",
    more: "Open form",
  },
  {
    title: "Logistics Booking",
    logo: F("RUKHxFTQWLyil475p9tI6eu2pK4.png"),
    chips: [{ label: "Form", tone: "blue" }],
    text: "Booking form for NUSSU logistics.",
    href: "https://forms.office.com/Pages/ResponsePage.aspx?id=Xu-lWwkxd06Fvc_rDTR-giaP8yaeDYxOhjSA1KMJSsVUNldWMkFYQU5JMUZPWUZHU0o0RjZJSDVLVi4u",
    more: "Open form",
  },
  {
    title: "Zoom",
    logo: F("DSvWlp1iPu993Uz3rmk8qRh9jkE.png"),
    chips: [{ label: "Licence", tone: "orange" }],
    text: "Zoom Premium accounts for NUS student leaders.",
    href: "https://nus.campuslabs.com/engage/submitter/form/start/663164",
    more: "Apply",
  },
  {
    title: "Adobe",
    logo: F("7hBiStbYa4VyJCauAGj5E6x1RY.png"),
    chips: [{ label: "Licence", tone: "orange" }],
    text: "Adobe Creative Cloud for NUS students.",
    href: "https://nusu.sharepoint.com/sites/NUSSUnet/SitePages/Adobe-Licensing-Scheme.aspx",
    more: "Open scheme",
  },
];

const ACADEMIC: CardItem[] = [
  {
    title: "Academic Calendar",
    image: F("MrgSd6CcqnT7TtC9tqsbGRWaIxA.jpg"),
    text: "Two semesters and a special term. Standard calendar for most schools.",
    href: "https://www.nus.edu.sg/registrar/docs/info/calendar/ay2024-2025.pdf",
    more: "Open calendar",
  },
  {
    title: "Examination Information",
    image: F("xqPSnnM1RyqBtPjPjC444zVCM8.jpg"),
    text: "Students are responsible for checking their own examination time-table.",
    href: "https://www.nus.edu.sg/registrar/academic-activities/examination",
    more: "Open page",
  },
  {
    title: "NUS Libraries",
    image: F("JEoYrZZ8xoovveoHrt9zQUOFdhU.webp"),
    text: "Eight libraries, six of which are located at Kent Ridge.",
    href: "https://nus.edu.sg/nuslibraries",
    more: "Open libraries",
  },
  {
    title: "Leave of Absence",
    image: F("nBasVwQatsXnMlrtuLsIcXY9EC4.jpg"),
    text: "Deadline for the application will be the last day of Recess Week.",
    href: "https://www.nus.edu.sg/registrar/administrative-policies-procedures/undergraduate/leave-of-absence",
    more: "Open page",
  },
  {
    title: "Student Feedback",
    image: F("3GUdLMn07uSe2pxyIeV854Mw3UA.jpg"),
    text: "Conducted two weeks before the start of each Semester Examination.",
    href: "https://www.nus.edu.sg/registrar/administrative-policies-procedures/graduate/student-feedback",
    more: "Open page",
  },
  {
    title: "Degree Verification",
    image: F("hpm7CCIsKgcruCzCWDmRagIszQ4.jpg"),
    text: "Self-verifiable electronic degree scrolls and graduate diplomas.",
    href: "https://www.nus.edu.sg/registrar/student-records/degree-verification",
    more: "Open page",
  },
];

const FINANCIAL: CardItem[] = [
  {
    title: "Financial Aid",
    image: F("kv04t8HGmv9SB7hTfOFuazvIKA.png"),
    text: "Help supplement your undergraduate study and living expenses.",
    href: "https://www.nus.edu.sg/oam/financial-aid",
    more: "Open Financial Aid",
  },
  {
    title: "Scholarships",
    image: F("KZfpElInJoPJPptpwy0l3Hbfk.png"),
    text: "Recognition of outstanding academic achievements, leadership qualities, and talents.",
    href: "https://www.nus.edu.sg/oam/scholarships",
    more: "Open Scholarships",
  },
];

const WELLBEING: CardItem[] = [
  {
    title: "Student Insurance",
    image: F("qrKetl7cu9Zf8Y9rNm5KMdjVG8k.png"),
    text: "Medical and personal accident insurance coverage.",
    href: "https://www.nus.edu.sg/uhc/billing-insurance/student-insurance",
    more: "Open page",
  },
  {
    title: "Counselling Services",
    image: F("s98ww1UsQKYShgQwE4NXwfoIu9g.jpg"),
    text: "Approach UCS with any personal goals or concerns.",
    href: "https://nus.edu.sg/hwb/ucs/",
    more: "Open UCS",
  },
  {
    title: "External Resources",
    image: F("a2AmFmaxY7EajstLACFHjJEnJdg.webp"),
    text: "External resources for students, libraries, and research.",
    href: "https://nus.edu.sg/hwb/resource/students/",
    more: "Open page",
  },
  {
    title: "UHC Appointment",
    image: F("xhK7iAlco97uMlaMBXVzVTY6N70.jpg"),
    text: "Specialist consultations scheduled by appointment.",
    href: "https://nus.edu.sg/hwb/book-an-appointment/",
    more: "Book now",
  },
  {
    title: "NUS Care Unit",
    image: F("6NJ2N1FqBR8Mh2gXr5DUZRVFXM.png"),
    text: "Reach out for support for sexual misconduct of any kind.",
    href: "https://care.nus.edu.sg/",
    more: "Open Care Unit",
  },
  {
    title: "NUS Hotlines",
    image: F("pPxTZVbWRa9TfpaMrrtslzh0.jpg"),
    text: "If you are in immediate danger, call +65 6874 1616.",
    href: "https://www.nus.edu.sg/uhc/contact-us",
    more: "Open contacts",
  },
];

export default function ResourcesPage() {
  return (
    <GuidePage
      path={PATH}
      current={PATH}
      crumbs={[{ label: "Home", href: "/" }, ...SEO[PATH].crumbs]}
      hero={{
        eyebrow: "Since 1949",
        title: "Resources",
        lead: "Here you will find guides to help kickstart your journey in NUS and Singapore.",
        actions: [
          { label: "Weekly updates", href: "/blog" },
          { label: "Student support", href: "/student-support", variant: "outline" },
        ],
        image: PHOTOS.library,
      }}
      related={HUB_GUIDES[PATH]}
      relatedTitle="Guides"
      relatedCount={8}
    >
      <Block id="services" title="Services" intro="NUSSU funds, forms and licences for students and student groups.">
        <PhotoCards columns={4} items={SERVICES} />
        <LinkPills items={[{ label: "Students' Fund guidelines", href: "https://docs.google.com/document/d/1B4dAvd36yF7W40jxqDH8W0nGDx9xMJpg/edit?usp=sharing&ouid=111471740949998547209&rtpof=true&sd=true" }]} />
      </Block>

      <Block id="announcements" title="Announcements" intro="The latest weekly updates from NUSSU." action={{ label: "All weekly updates", href: "/blog" }}>
        <PostList items={latestPosts.slice(0, 6).map((p) => ({ title: p.title, date: p.date, href: `/blog/${p.slug}`, tag: p.label }))} />
      </Block>

      <Block id="academic" title="Academic" intro="Calendar, examinations, libraries and records.">
        <PhotoCards columns={3} items={ACADEMIC} />
      </Block>

      <Block id="financial" title="Financial matters" intro="Support for study and living costs, and recognition for achievement.">
        <PhotoCards columns={2} items={FINANCIAL} />
      </Block>

      <Block id="wellbeing" title="Wellbeing" intro="Health, counselling and safety support from NUS.">
        <PhotoCards columns={3} items={WELLBEING} />
      </Block>
    </GuidePage>
  );
}
