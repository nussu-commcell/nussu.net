import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FollowUs, Info, Intro, KeyEvents } from "@/components/home";
import { HubRow } from "@/components/ds/HubRow";
import { HOME_HUBS } from "@/content/guides";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata: Metadata = seoMetadata("/");

export default function Home() {
  return (
    <>
    <Page laptop nav="home" trigger={false}>
      <Intro />
      <KeyEvents />
      <Info />
      <FollowUs />
      {/* Its own ground and z-index: without them the sticky hero (z-index 1) paints over this last block. */}
      <div className={styles.hubs}>
        <HubRow links={HOME_HUBS} top="none" />
      </div>
    </Page>
    <JsonLd data={breadcrumbsFor("/")} />
    </>
  );
}
