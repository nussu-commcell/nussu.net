import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { Stories } from "@/components/yih/Stories";
import { DEFAULT_DESCRIPTION, pageTitle } from "@/lib/site";

// Framer uses the site default title here; a unique title is a deliberate UI fix.
export const metadata: Metadata = {
  title: pageTitle("YIH Reopening"),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/yih-reopening" },
};

export default function YihReopeningPage() {
  return (
    <Page laptop triggerColor="#f4f4f4" reveal={false}>
      <Stories />
    </Page>
  );
}
