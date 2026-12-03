import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { AboutBody } from "@/components/about/AboutBody";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/about");

export default function AboutPage() {
  return (
    <>
    <Page laptop>
      <AboutBody />
    </Page>
    <JsonLd data={breadcrumbsFor("/about")} />
    </>
  );
}
