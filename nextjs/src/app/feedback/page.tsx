import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FEEDBACK_URL } from "@/components/shell/data";
import { Breadcrumbs, Button, FaqList, JsonLd, PageIntro, Prose, RelatedLinks, Section, breadcrumbSchema, faqSchema } from "@/components/ds";
import { ABOUT_CRUMB, HOME_CRUMB, roleLink } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Bullets, Paras, faqEntries } from "@/components/pages/about/rich";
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
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH), faqSchema(faq), contact]} />

      <PageIntro
        variant="article"
        eyebrow="About"
        title="Student Feedback"
        lead="NUSSU speaks for every full-time undergraduate to the University. If something at NUS needs to change, tell NUSSU."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <Button href={FEEDBACK_URL} arrow>
            Open the feedback form
          </Button>
        }
      />

      <Section name="Tell NUSSU" top="none">
        <Prose>
          <Bullets
            items={[
              "Use the Feedback Form link in the site menu.",
              "Email the right secretary. The mailboxes for the President, Vice-Presidents, General Secretary, Financial, Communications, Student Life and Student Welfare Secretaries are on the [About page](/about).",
              "Message [@mynussu](https://www.instagram.com/mynussu/) on Instagram.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Who to ask">
        <Prose>
          <Paras
            items={[
              `Welfare problems go to the ${roleLink("Student Welfare Secretary")}, and event ideas to the ${roleLink("Student Life Secretary")}. For health, counselling and safety, see [Student Support](/student-support).`,
            ]}
          />
        </Prose>
      </Section>

      <Section name="Results">
        <Prose>
          <Paras
            items={[
              "NUSSU's About page counts 67+ changes pushed for students, and says NUSSU continues to engage the relevant school offices on longer-term policy proposals and support. The current figures are on the [About page](/about).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="NUS surveys">
        <Prose>
          <Paras items={["NUS runs its own student feedback exercise two weeks before each Semester Examination, according to NUSSU's Resources page. That is separate from feedback to NUSSU. See [Resources](/resources)."]} />
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} />
      </Section>

      <RelatedLinks
        links={[
          { label: "About NUSSU", href: "/about", text: "Roles, mailboxes and funds." },
          { label: "Student Support", href: "/student-support", text: "Welfare, health and counselling across NUS." },
          { label: "FAQ", href: "/faq", text: "Short answers about NUSSU." },
          { label: "Get involved", href: "/get-involved", text: "Help NUSSU make the changes." },
        ]}
      />
    </Page>
  );
}
