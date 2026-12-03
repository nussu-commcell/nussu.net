import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { Intro } from "@/components/campus-life/Intro";
import { CampusBody } from "@/components/campus-life/Body";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/campus-life");

export default function CampusLifePage() {
  return (
    <>
    <Page>
      <Intro />
      <CampusBody />
    </Page>
    <JsonLd data={breadcrumbsFor("/campus-life")} />
    </>
  );
}
