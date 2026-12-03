import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { Intro } from "@/components/campus-life/Intro";
import { CampusBody } from "@/components/campus-life/Body";
import { DEFAULT_DESCRIPTION, pageTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: pageTitle("Campus Life"),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/campus-life" },
};

export default function CampusLifePage() {
  return (
    <Page>
      <Intro />
      <CampusBody />
    </Page>
  );
}
