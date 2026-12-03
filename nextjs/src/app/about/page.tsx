import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { AboutBody } from "@/components/about/AboutBody";
import { pageTitle, DEFAULT_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: pageTitle("About"),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Page laptop>
      <AboutBody />
    </Page>
  );
}
