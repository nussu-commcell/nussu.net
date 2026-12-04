import type { Metadata } from "next";
import { CalendarClock, Keyboard, ListChecks, Smartphone } from "lucide-react";
import { ADDRESS, FEEDBACK_URL } from "@/components/shell/data";
import { HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Rich } from "@/components/pages/about/rich";
import { Block, Channels, Doc, GuidePage, PHOTOS, Points } from "@/components/blocks";

const PATH = "/accessibility";
const crumbs = [HOME_CRUMB, { label: "Accessibility" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Accessibility"),
  description: "Accessibility on nussu.net: what works, the problems we know about, and how to report a barrier to the NUS Students' Union.",
  path: PATH,
  ogTitle: "Accessibility",
  section: "Legal",
});

const P = ({ t }: { t: string }) => (
  <p>
    <Rich text={t} />
  </p>
);

export default function AccessibilityPage() {
  return (
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      hero={{
        eyebrow: "Legal",
        title: "Accessibility",
        lead: "NUSSU wants every student to be able to use this site. This page says what works, what does not yet, and how to tell us.",
        image: PHOTOS.studentsWalking,
      }}
      facts={[
        { icon: ListChecks, label: "Aim", value: "WCAG 2.2 level AA" },
        { icon: Keyboard, label: "Menu, buttons and question lists", value: "Work with a keyboard" },
        { icon: Smartphone, label: "Layouts", value: "Phone to wide desktop" },
        { icon: CalendarClock, label: "Last updated", value: "3 December 2026" },
      ]}
      related={[
        { label: "Privacy", href: "/privacy", text: "What this site collects and how to opt out." },
        { label: "Feedback", href: "/feedback", text: "Ways to reach NUSSU." },
        { label: "About NUSSU", href: "/about", text: "Who runs this site." },
      ]}
    >
      <Block id="statement" top="small">
        <Doc
          items={[
            {
              title: "Our aim",
              body: (
                <>
                  <P t="NUSSU aims for this site to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. The site has not had an independent audit, so this page lists what we know from our own checks." />
                  <P t="This page describes the site in plain words. It is not legal advice." />
                </>
              ),
            },
            {
              title: "What works",
              body: (
                <Points
                  items={[
                    "Pages use real headings, one main heading per page, and a breadcrumb trail on the newer pages.",
                    "The menu, buttons and question lists work with a keyboard. Question lists tell screen readers whether an answer is open, and closed answers stay out of the tab order.",
                    "Text is real text, so it resizes with your browser settings and reads aloud with a screen reader.",
                    "Layouts adapt from phone width to wide desktop screens.",
                    "Newer pages respect the reduced motion setting on your device.",
                    "Images on newer pages carry a description.",
                  ]}
                />
              ),
            },
            {
              title: "Known issues",
              body: (
                <Points
                  items={[
                    "Grey text, such as the line under a page title and small labels, is lighter than the 4.5 to 1 contrast ratio that WCAG AA asks for on normal text. It is about 3.8 to 1.",
                    "The menu bar has no background, so on long pages the logo can sit on top of the text as you scroll.",
                    "Older pages, such as Home, About and Freshman, use scroll-driven motion, and Freshman has an interactive 3D lanyard. They may not follow the reduced motion setting.",
                    "Some event photos on older pages carry placeholder descriptions left over from the site template, not a description of the photo.",
                  ]}
                />
              ),
            },
            {
              title: "Other services",
              body: (
                <P t="Some content comes from other services that NUSSU does not control: embedded Instagram posts, the Microsoft Forms feedback form, and SharePoint and PDF documents with funding rules. Their accessibility depends on those services. If you cannot use one of them, write to us and we will pass the content on in another way." />
              ),
            },
            {
              title: "Report a barrier",
              body: (
                <>
                  <P t={`Tell us the page address, what went wrong and the device or assistive technology you use. Use the [feedback form](${FEEDBACK_URL}), write to a role mailbox listed on the [About page](/about), or write to NUSSU at ${ADDRESS}.`} />
                  <Channels
                    columns={2}
                    items={[
                      { kind: "form", label: "Feedback form", value: "In the footer of every page", href: FEEDBACK_URL },
                      { kind: "web", label: "Role mailboxes", value: "On the About page", href: "/about" },
                    ]}
                  />
                  <P t="If you need information from this site in another format, ask in the same way." />
                </>
              ),
            },
            {
              title: "Updated",
              body: <P t="Last updated 3 December 2026." />,
            },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
