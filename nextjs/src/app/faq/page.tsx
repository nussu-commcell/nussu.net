import type { Metadata } from "next";
import { FaqFeedbackNudge } from "@/components/experiments/FaqFeedbackNudge";
import { Page } from "@/components/shell/Page";
import { Breadcrumbs, JsonLd, PageIntro, breadcrumbSchema } from "@/components/ds";
import { Block, FeatureGrid } from "@/components/blocks";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { FAQ_TOPICS, faqCount } from "@/content/faq";

const PATH = "/faq";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "FAQ" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("FAQ"),
  description: `${faqCount()} answers on NUSSU membership, the Council, orientation, events, clubs, halls, welfare and funding, grouped by topic for NUS students.`,
  path: PATH,
  ogTitle: "NUSSU FAQ",
  section: "About",
});

export default function FaqPage() {
  return (
    <Page laptop current="/about">
      <JsonLd data={breadcrumbSchema(crumbs, PATH)} />
      <PageIntro
        variant="article"
        title="NUSSU FAQ"
        lead="Short answers about the NUS Students' Union, written for students."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />
      <Block top="intro">
        <FeatureGrid
          columns={3}
          items={FAQ_TOPICS.map((t) => ({
            icon: t.icon,
            title: t.name,
            text: t.blurb,
            href: `/faq/${t.slug}`,
            more: `${t.items.length} questions`,
          }))}
        />
      </Block>
      <Block bottom="default">
        <FaqFeedbackNudge />
      </Block>
    </Page>
  );
}
