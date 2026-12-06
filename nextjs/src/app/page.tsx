import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { AllBlogs, FollowUs, Info, Intro, KeyEvents } from "@/components/home";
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
      <AllBlogs />
      <FollowUs />
    </Page>
    <JsonLd data={breadcrumbsFor("/")} />
    </>
  );
}
