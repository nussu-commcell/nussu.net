import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FollowUs, Info, Intro, KeyEvents } from "@/components/home";
import { DEFAULT_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: DEFAULT_TITLE,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <Page laptop nav="home" trigger={false}>
      <Intro />
      <KeyEvents />
      <Info />
      <FollowUs />
    </Page>
  );
}
