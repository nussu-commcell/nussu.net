import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { ResourcesBody } from "@/components/resources/ResourcesBody";
import { DEFAULT_DESCRIPTION, pageTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: pageTitle("Resources"),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/resources" },
  openGraph: { title: pageTitle("Resources"), url: "/resources" },
  twitter: { title: pageTitle("Resources") },
};

export default function ResourcesPage() {
  return (
    <Page>
      <ResourcesBody />
    </Page>
  );
}
