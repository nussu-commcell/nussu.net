import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FollowUs, Info, Intro, KeyEvents } from "@/components/home";
import { HubRow } from "@/components/ds/HubRow";
import { HOME_HUBS } from "@/content/guides";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/");

export default function Home() {
  return (
    <>
    <Page laptop nav="home" trigger={false}>
      <Intro />
      <KeyEvents />
      <Info />
      <FollowUs />
      <HubRow links={HOME_HUBS} top="none" />
    </Page>
    <JsonLd data={breadcrumbsFor("/")} />
    </>
  );
}
