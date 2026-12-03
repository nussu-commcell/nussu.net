import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { Stories } from "@/components/yih/Stories";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

// Framer uses the site default title here; a unique title is a deliberate UI fix.
export const metadata: Metadata = seoMetadata("/yih-reopening");

export default function YihReopeningPage() {
  return (
    <>
    <Page laptop triggerColor="#f4f4f4" reveal={false}>
      <Stories />
    </Page>
    <JsonLd data={breadcrumbsFor("/yih-reopening")} />
    </>
  );
}
