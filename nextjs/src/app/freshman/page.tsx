import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { FreshmanBody } from "@/components/freshman/FreshmanBody";
import { DEFAULT_DESCRIPTION, pageTitle } from "@/lib/site";

export const metadata: Metadata = {
  title: pageTitle("Freshman"),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/freshman" },
  openGraph: { title: pageTitle("Freshman"), url: "/freshman" },
  twitter: { title: pageTitle("Freshman") },
};

export default function FreshmanPage() {
  return (
    <Page>
      <FreshmanBody />
    </Page>
  );
}
