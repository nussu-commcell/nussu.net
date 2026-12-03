import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FreshmanBody } from "@/components/freshman/FreshmanBody";
import { FRESHMAN_FAQ } from "@/components/freshman/faq-data";
import { faqSchema } from "@/components/ds/JsonLd";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/freshman");

export default function FreshmanPage() {
  return (
    <>
    <Page>
      <FreshmanBody />
    </Page>
    <JsonLd data={[breadcrumbsFor("/freshman"), faqSchema(FRESHMAN_FAQ.map((f) => ({ q: f.q.trim(), a: f.a, text: f.a })))]} />
    </>
  );
}
