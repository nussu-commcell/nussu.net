import type { Metadata } from "next";
import { Activity, BarChart3, Gauge, MousePointerClick, Image as ImageIcon, Megaphone, ShieldCheck, UserX, Layers } from "lucide-react";
import { ADDRESS, FEEDBACK_URL } from "@/components/shell/data";
import { HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Rich } from "@/components/pages/about/rich";
import { Block, Channels, Doc, FeatureGrid, GuidePage, PHOTOS, Points } from "@/components/blocks";

const PATH = "/privacy";
const crumbs = [HOME_CRUMB, { label: "Privacy" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Privacy"),
  description: "Privacy on nussu.net: the analytics, advertising and embedded services this site loads, what they collect and how to opt out.",
  path: PATH,
  ogTitle: "Privacy",
  section: "Legal",
});

const P = ({ t }: { t: string }) => (
  <p>
    <Rich text={t} />
  </p>
);

export default function PrivacyPage() {
  return (
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      hero={{
        eyebrow: "Legal",
        title: "Privacy",
        lead: "What this website collects, who else collects data when you visit, and how to say no.",
        image: PHOTOS.nusFolder,
      }}
      facts={[
        { icon: UserX, label: "Accounts, sign-in and forms", value: "None" },
        { icon: ShieldCheck, label: "Personal details asked on this site", value: "None" },
        { icon: Layers, label: "Other services loaded", value: "Six, listed below" },
      ]}
      related={[
        { label: "Accessibility", href: "/accessibility", text: "How the site works for everyone, and what to report." },
        { label: "About NUSSU", href: "/about", text: "Who runs this site." },
        { label: "FAQ", href: "/faq", text: "Short answers about NUSSU." },
      ]}
    >
      <Block id="policy">
        <Doc
          items={[
            {
              title: "Summary",
              body: (
                <>
                  <P t="nussu.net is the website of the National University of Singapore Students' Union (NUSSU). It has no accounts, no sign-in and no forms. NUSSU does not ask you for your name, email address or any other personal details on this site." />
                  <P t="The site does load a few services from other companies: Google Analytics, Cloudflare Web Analytics, Microsoft Clarity, PostHog, Google AdSense and embedded Instagram posts. They can collect technical information about your visit. This page lists them." />
                  <P t="This page describes how the site works in plain words. It is not legal advice." />
                </>
              ),
            },
            {
              title: "What we collect",
              body: (
                <>
                  <P t="NUSSU does not store personal data from the pages of this site. The only information about your visit comes from the services below, and NUSSU sees it as reports, such as how many people opened a page." />
                  <P t="If you write to a NUSSU mailbox or use the feedback form, NUSSU receives what you send, and uses it to reply and to look into the issue you raised. See Contact below." />
                </>
              ),
            },
            {
              title: "Services",
              body: (
                <>
                  <FeatureGrid
                    columns={2}
                    items={[
                      {
                        icon: Activity,
                        title: "Google Analytics 4",
                        chips: [{ label: "Google", tone: "orange" }],
                        text: "Counts visits and page views and shows which pages are used. It sets cookies, such as one named _ga, and records technical data such as your browser, device and approximate location.",
                      },
                      {
                        icon: Gauge,
                        title: "Cloudflare Web Analytics",
                        chips: [{ label: "Cloudflare", tone: "orange" }],
                        text: "Measures page loads and site speed. Cloudflare describes it as privacy-first and says it does not use cookies.",
                      },
                      {
                        icon: MousePointerClick,
                        title: "Microsoft Clarity",
                        chips: [{ label: "Microsoft", tone: "orange" }],
                        text: "Records how visitors scroll and click, as heatmaps and session replays, so we can see where a page is hard to use. Text you type into fields is masked. It sets cookies, such as one named _clck.",
                      },
                      {
                        icon: BarChart3,
                        title: "PostHog",
                        chips: [{ label: "PostHog", tone: "orange" }],
                        text: "Counts page views and records session replays and page errors, so we can fix broken pages. Text you type into fields is masked and form contents are not sent. It sets a cookie that starts with ph_.",
                      },
                      {
                        icon: Megaphone,
                        title: "Google AdSense",
                        chips: [{ label: "Google", tone: "orange" }],
                        text: "Shows and measures ads. It uses cookies and can show ads based on your interests, depending on your Google settings.",
                      },
                      {
                        icon: ImageIcon,
                        title: "Instagram embeds",
                        chips: [{ label: "Meta", tone: "orange" }],
                        text: "Shows Instagram posts inside a page. Meta can set cookies and see that your browser loaded the post.",
                      },
                    ]}
                  />
                  <P t="Google, Cloudflare, Microsoft and PostHog run their services in many countries, so data about your visit can be processed outside Singapore. Each company sets how long it keeps its data. Read their own policies for the details." />
                </>
              ),
            },
            {
              title: "Cookies",
              body: (
                <P t="Cookies are small files your browser keeps for a website. On this site they come from Google Analytics, Microsoft Clarity, PostHog, Google AdSense and Instagram embeds. The site does not show a cookie banner at the moment, so use the choices in the next section if you want to limit them." />
              ),
            },
            {
              title: "Your choices",
              body: (
                <>
                  <Points
                    items={[
                      "Change your browser settings to block or delete cookies, or open the site in a private window.",
                      <Rich key="ga" text="Install the [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout) to stop Google Analytics from recording your visits." />,
                      <Rich key="ads" text="Turn off personalised ads in your [Google ad settings](https://adssettings.google.com)." />,
                      "Use a content blocker to stop analytics, ad and embed scripts from loading.",
                    ]}
                  />
                  <P t="The pages still work if you block these services." />
                </>
              ),
            },
            {
              title: "Other sites",
              body: (
                <>
                  <P t="Some links leave this site: NUSSU's Instagram, Telegram, TikTok and LinkedIn pages, the Microsoft Forms feedback form, and SharePoint documents with funding rules. Each has its own privacy policy, and NUSSU does not control what they collect." />
                  <P t="Policies: [Google](https://policies.google.com/privacy), [Google cookies](https://policies.google.com/technologies/cookies), [Cloudflare](https://www.cloudflare.com/privacypolicy/), [Instagram](https://help.instagram.com/519522125107875), [Microsoft](https://privacy.microsoft.com/en-us/privacystatement) and [PostHog](https://posthog.com/privacy)." />
                  <P t="In Singapore, the Personal Data Protection Act 2012 sets rules for organisations that collect personal data. You can ask NUSSU what it holds about you by writing to the address below." />
                </>
              ),
            },
            {
              title: "Contact",
              body: (
                <>
                  <P t={`Write to NUSSU at ${ADDRESS}, or use the [feedback form](${FEEDBACK_URL}). Role mailboxes are on the [About page](/about).`} />
                  <Channels
                    columns={2}
                    items={[
                      { kind: "form", label: "Feedback form", value: "Online form", href: FEEDBACK_URL },
                      { kind: "web", label: "Role mailboxes", value: "On the About page", href: "/about" },
                    ]}
                  />
                </>
              ),
            },
            {
              title: "Changes",
              body: <P t="NUSSU may update this page when the site adds or removes a service." />,
            },
          ]}
        />
      </Block>
    </GuidePage>
  );
}
