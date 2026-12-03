import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { ResourcesBody } from "@/components/resources/ResourcesBody";
import { RelatedLinks } from "@/components/ds/RelatedLinks";
import { HUB_GUIDES } from "@/content/guides";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/resources");

export default function ResourcesPage() {
  return (
    <>
    <Page>
      <ResourcesBody />
      <RelatedLinks title="Guides" links={HUB_GUIDES["/resources"]} top="none" bottom="default" />
    </Page>
    <JsonLd data={breadcrumbsFor("/resources")} />
    </>
  );
}
