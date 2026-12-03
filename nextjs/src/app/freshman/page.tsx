import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FreshmanBody } from "@/components/freshman/FreshmanBody";
import { FRESHMAN_FAQ } from "@/components/freshman/faq-data";
import { faqSchema } from "@/components/ds/JsonLd";
import { RelatedLinks } from "@/components/ds/RelatedLinks";
import { HUB_GUIDES } from "@/content/guides";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/freshman");

export default function FreshmanPage() {
  return (
    <>
    <Page>
      <FreshmanBody />
      <RelatedLinks title="Guides" links={HUB_GUIDES["/freshman"]} top="none" bottom="default" />
    </Page>
    <JsonLd data={[breadcrumbsFor("/freshman"), faqSchema(FRESHMAN_FAQ.map((f) => ({ q: f.q.trim(), a: f.a, text: f.a })))]} />
    </>
  );
}
