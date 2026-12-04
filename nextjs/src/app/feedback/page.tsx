import type { Metadata } from "next";
import { CalendarClock, Mail, MessageSquareText, TrendingUp } from "lucide-react";
import { FEEDBACK_URL } from "@/components/shell/data";
import { Block, Callout, Channels, FeatureGrid, GuidePage, PHOTOS, Split, Stats } from "@/components/blocks";
import { ABOUT_CRUMB, HOME_CRUMB, mailbox, roleLink } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Rich, faqEntries } from "@/components/pages/about/rich";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = "/feedback";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "Feedback" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Feedback"),
  description: "How NUS students raise issues with NUSSU: the feedback form, role mailboxes and Instagram, plus who to ask for what.",
  path: PATH,
  ogTitle: "Student Feedback",
  section: "About",
});

const faq = faqEntries([
  {
    q: "Where is the feedback form?",
    a: "Use the Feedback Form link in the site menu. It is a Microsoft Forms page, so what you type goes to NUSSU through Microsoft and not through this site.",
  },
  { q: "Who do I write to about welfare?", a: `The ${roleLink("Student Welfare Secretary")}. For health, counselling and safety, see [Student Support](/student-support).` },
  { q: "Who do I write to about events?", a: `The ${roleLink("Student Life Secretary")}.` },
  {
    q: "Is NUS student feedback the same thing?",
    a: "No. NUS runs its own student feedback exercise two weeks before each Semester Examination, according to NUSSU's Resources page. See [Resources](/resources).",
  },
]);

export default function FeedbackPage() {
  const contact = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Student Feedback",
    url: `${SITE_URL}${PATH}`,
    about: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  const welfare = mailbox("Student Welfare Secretary");
  const life = mailbox("Student Life Secretary");
  return (
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      schema={[contact]}
      hero={{
        eyebrow: "About",
        title: "Student Feedback",
        lead: "NUSSU speaks for every full-time undergraduate to the University. If something at NUS needs to change, tell NUSSU.",
        chips: ["Feedback form", "Role mailboxes", "Instagram"],
        actions: [
          { label: "Open the feedback form", href: FEEDBACK_URL },
          { label: "Role mailboxes", href: "/about", variant: "outlineLight" },
        ],
        image: PHOTOS.workshopRoom,
      }}
      facts={[
        { icon: MessageSquareText, label: "Feedback form", value: "Link in the site menu" },
        { icon: Mail, label: "Email", value: "The right secretary" },
        { icon: TrendingUp, label: "Changes pushed", value: "67+ for students" },
        { icon: CalendarClock, label: "NUS student feedback", value: "Two weeks before each Semester Examination" },
      ]}
      faq={faq}
      related={[
        { label: "About NUSSU", href: "/about", text: "Roles, mailboxes and funds." },
        { label: "Student Support", href: "/student-support", text: "Welfare, health and counselling across NUS." },
        { label: "FAQ", href: "/faq", text: "Short answers about NUSSU." },
        { label: "Get involved", href: "/get-involved", text: "Help NUSSU make the changes." },
      ]}
      cta={{
        title: "Tell NUSSU",
        text: "If something at NUS needs to change, say so through the feedback form.",
        primary: { label: "Open the feedback form", href: FEEDBACK_URL },
        secondary: { label: "Get involved", href: "/get-involved" },
        image: PHOTOS.council,
      }}
    >
      <Block id="tell-nussu" title="Tell NUSSU" top="small">
        <Channels
          items={[
            { kind: "form", label: "Feedback Form", value: "Link in the site menu", href: FEEDBACK_URL },
            { kind: "email", label: "Role mailboxes", value: "On the About page", href: "/about" },
            { label: "Instagram", value: "@mynussu", href: "https://www.instagram.com/mynussu/" },
          ]}
        />
        <p style={{ marginTop: 24, maxWidth: 720 }}>
          <Rich text="The mailboxes for the President, Vice-Presidents, General Secretary, Financial, Communications, Student Life and Student Welfare Secretaries are on the [About page](/about)." />
        </p>
      </Block>

      <Block id="who-to-ask" title="Who to ask" tone="tint">
        <FeatureGrid
          items={[
            {
              icon: Mail,
              title: "Welfare",
              text: "Welfare problems go to the Student Welfare Secretary.",
              href: `mailto:${welfare}`,
              more: "Email the secretary",
            },
            {
              icon: Mail,
              title: "Events",
              text: "Event ideas go to the Student Life Secretary.",
              href: `mailto:${life}`,
              more: "Email the secretary",
            },
            {
              icon: MessageSquareText,
              title: "Health and safety",
              text: "For health, counselling and safety, see Student Support.",
              href: "/student-support",
              more: "Student Support",
            },
          ]}
        />
      </Block>

      <Block id="results">
        <Split
          image={PHOTOS.workshop}
          title="Results"
          actions={[{ label: "See the About page", href: "/about" }]}
        >
          <p>
            NUSSU&rsquo;s About page counts 67+ changes pushed for students, and says NUSSU continues to engage the relevant school
            offices on longer-term policy proposals and support. The current figures are on the{" "}
            <Rich text="[About page](/about)" />.
          </p>
        </Split>
        <Stats items={[{ value: "67+", label: "Changes pushed for students, as counted on the About page" }]} />
      </Block>

      <Block id="nus-surveys" title="NUS surveys" tone="tint">
        <Callout
          tone="info"
          icon={CalendarClock}
          title="NUS runs its own student feedback exercise"
          action={{ label: "Resources", href: "/resources", variant: "outline" }}
        >
          It runs two weeks before each Semester Examination, according to NUSSU&rsquo;s Resources page. That is separate from feedback to
          NUSSU.
        </Callout>
      </Block>
    </GuidePage>
  );
}
