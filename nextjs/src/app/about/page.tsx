import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { AboutBody } from "@/components/about/AboutBody";
import { RelatedLinks } from "@/components/ds/RelatedLinks";
import { HUB_GUIDES } from "@/content/guides";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/about");

export default function AboutPage() {
  return (
    <>
    <Page laptop>
      <AboutBody />
      <RelatedLinks title="Guides" links={HUB_GUIDES["/about"]} top="none" bottom="default" />
    </Page>
    <JsonLd data={breadcrumbsFor("/about")} />
    </>
  );
}
