import type { Metadata, Viewport } from "next";
import { DEFAULT_DESCRIPTION, OG_IMAGE, pageTitle } from "@/lib/site";
import { FopShell } from "@/components/fop/FopShell";
import { Stage } from "@/components/fop/Stage";
import { Finder } from "@/components/fop/Finder";
import { Events } from "@/components/fop/Events";
import { Academic } from "@/components/fop/Academic";
import { ContactFooter } from "@/components/fop/ContactFooter";

export const metadata: Metadata = {
  title: pageTitle("FOP"),
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/fop" },
  openGraph: { type: "website", url: "/fop", title: pageTitle("FOP"), description: DEFAULT_DESCRIPTION, images: [OG_IMAGE] },
};

/**
 * Framer's meta is `width=device-width` with no initial-scale. Next adds `initial-scale=1` by default,
 * which stops phones from zooming out to fit /fop's 1280px-wide stage the way the Framer page does.
 */
export const viewport: Viewport = { width: "device-width", initialScale: undefined };

/** Freshman Orientation Projects: standalone page (own header and burger), so it does not use <Page>. */
export default function FopPage() {
  return (
    <FopShell>
      <div className="framer-1ec9q4q" data-framer-name="Main">
        <Stage />
        <div className="framer-16xdeew" data-framer-name="Spacer">
          <div className="framer-wld7sn" data-framer-name="Draft">
            <Finder />
            <Events />
            <Academic />
            <ContactFooter />
          </div>
        </div>
      </div>
    </FopShell>
  );
}
