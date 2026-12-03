import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { Intro } from "@/components/campus-life/Intro";
import { CampusBody } from "@/components/campus-life/Body";
import { RelatedLinks } from "@/components/ds/RelatedLinks";
import { HUB_GUIDES } from "@/content/guides";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/campus-life");

export default function CampusLifePage() {
  return (
    <>
    <Page>
      <Intro />
      <CampusBody />
      <RelatedLinks title="Guides" links={HUB_GUIDES["/campus-life"]} top="none" bottom="default" />
    </Page>
    <JsonLd data={breadcrumbsFor("/campus-life")} />
    </>
  );
}
