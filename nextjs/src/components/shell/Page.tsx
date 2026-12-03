import { Navigation } from "./Navigation";
import { Footer } from "./Footer";

/** The frame every route except /fop renders in: fixed Navigation, the page body, then the sticky Footer. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      <main data-section="Body">{children}</main>
      <Footer />
    </>
  );
}
