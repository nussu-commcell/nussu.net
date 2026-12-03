import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { ResourcesBody } from "@/components/resources/ResourcesBody";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/resources");

export default function ResourcesPage() {
  return (
    <>
    <Page>
      <ResourcesBody />
    </Page>
    <JsonLd data={breadcrumbsFor("/resources")} />
    </>
  );
}
