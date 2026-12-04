import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/shell/Page";
import { Breadcrumbs, FaqList, JsonLd, PageIntro, breadcrumbSchema, faqSchema } from "@/components/ds";
import { Block } from "@/components/blocks";
import { AllTopics } from "@/components/faq/AllTopics";
import { ABOUT_CRUMB, HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { faqEntries } from "@/components/pages/about/rich";
import { FAQ_TOPICS, faqTopic } from "@/content/faq";

export const dynamicParams = false;
export const generateStaticParams = () => FAQ_TOPICS.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const t = faqTopic((await params).topic);
  if (!t) return {};
  return pageMetadata({ title: titleFor(t.seoLabel), description: t.description, path: `/faq/${t.slug}`, ogTitle: t.name, section: "FAQ" });
}

export default async function FaqTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const t = faqTopic((await params).topic);
  if (!t) notFound();
  const path = `/faq/${t.slug}`;
  const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "FAQ", href: "/faq" }, { label: t.name }];
  const entries = faqEntries(t.items);
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, path), faqSchema(entries)]} />
      <PageIntro variant="article" title={t.name} breadcrumbs={<Breadcrumbs items={crumbs} />} />
      <Block bottom="default" top="intro">
        <FaqList items={entries} capitalize={false} />
        <AllTopics />
      </Block>
    </Page>
  );
}
