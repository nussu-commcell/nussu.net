import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { AllBlogs, FollowUs, Info, Intro, KeyEvents } from "@/components/home";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

/** Approved home link preview (static file in public/og, not the generated /og card). */
const HOME_OG = { url: `${SITE_URL}/og/home-2026-12.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: "NUS Students' Union (NUSSU)" };

export const metadata: Metadata = seoMetadata("/", HOME_OG);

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
