import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { ADDRESS, FEEDBACK_URL } from "@/components/shell/data";
import { Breadcrumbs, JsonLd, PageIntro, Prose, RelatedLinks, Section, breadcrumbSchema } from "@/components/ds";
import { HOME_CRUMB } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Bullets, Paras } from "@/components/pages/about/rich";

const PATH = "/privacy";
const crumbs = [HOME_CRUMB, { label: "Privacy" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Privacy"),
  description: "Privacy on nussu.net: the analytics, advertising and embedded services this site loads, what they collect and how to opt out.",
  path: PATH,
  ogTitle: "Privacy",
  section: "Legal",
});

export default function PrivacyPage() {
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH)]} />

      <PageIntro
        variant="article"
        eyebrow="Legal"
        title="Privacy"
        lead="What this website collects, who else collects data when you visit, and how to say no."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="Summary" top="none">
        <Prose>
          <Paras
            items={[
              "nussu.net is the website of the National University of Singapore Students' Union (NUSSU). It has no accounts, no sign-in and no forms. NUSSU does not ask you for your name, email address or any other personal details on this site.",
              "The site does load a few services from other companies: Google Analytics, Cloudflare Web Analytics, Google AdSense and embedded Instagram posts. They can collect technical information about your visit. This page lists them.",
              "This page describes how the site works in plain words. It is not legal advice.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="What we collect">
        <Prose>
          <Paras
            items={[
              "NUSSU does not store personal data from the pages of this site. The only information about your visit comes from the services below, and NUSSU sees it as reports, such as how many people opened a page.",
              "If you write to a NUSSU mailbox or use the feedback form, NUSSU receives what you send, and uses it to reply and to look into the issue you raised. See Contact below.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Services">
        <Prose>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Provider</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Google Analytics 4</td>
                <td>Google</td>
                <td>Counts visits and page views and shows which pages are used. It sets cookies, such as one named _ga, and records technical data such as your browser, device and approximate location.</td>
              </tr>
              <tr>
                <td>Cloudflare Web Analytics</td>
                <td>Cloudflare</td>
                <td>Measures page loads and site speed. Cloudflare describes it as privacy-first and says it does not use cookies.</td>
              </tr>
              <tr>
                <td>Google AdSense</td>
                <td>Google</td>
                <td>Shows and measures ads. It uses cookies and can show ads based on your interests, depending on your Google settings.</td>
              </tr>
              <tr>
                <td>Instagram embeds</td>
                <td>Meta</td>
                <td>Shows Instagram posts inside a page. Meta can set cookies and see that your browser loaded the post.</td>
              </tr>
            </tbody>
          </table>
          <Paras
            items={[
              "Google and Cloudflare run their services in many countries, so data about your visit can be processed outside Singapore. Each company sets how long it keeps its data. Read their own policies for the details.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Cookies">
        <Prose>
          <Paras
            items={[
              "Cookies are small files your browser keeps for a website. On this site they come from Google Analytics, Google AdSense and Instagram embeds. The site does not show a cookie banner at the moment, so use the choices in the next section if you want to limit them.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Your choices">
        <Prose>
          <Bullets
            items={[
              "Change your browser settings to block or delete cookies, or open the site in a private window.",
              "Install the [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout) to stop Google Analytics from recording your visits.",
              "Turn off personalised ads in your [Google ad settings](https://adssettings.google.com).",
              "Use a content blocker to stop analytics, ad and embed scripts from loading.",
            ]}
          />
          <Paras
            items={[
              "The pages still work if you block these services.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Other sites">
        <Prose>
          <Paras
            items={[
              "Some links leave this site: NUSSU's Instagram, Telegram, TikTok and LinkedIn pages, the Microsoft Forms feedback form, and SharePoint documents with funding rules. Each has its own privacy policy, and NUSSU does not control what they collect.",
              "Policies: [Google](https://policies.google.com/privacy), [Google cookies](https://policies.google.com/technologies/cookies), [Cloudflare](https://www.cloudflare.com/privacypolicy/), [Instagram](https://help.instagram.com/519522125107875) and [Microsoft](https://privacy.microsoft.com/en-us/privacystatement).",
              "In Singapore, the Personal Data Protection Act 2012 sets rules for organisations that collect personal data. You can ask NUSSU what it holds about you by writing to the address below.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Contact">
        <Prose>
          <Paras
            items={[
              `Write to NUSSU at ${ADDRESS}, or use the [feedback form](${FEEDBACK_URL}). Role mailboxes are on the [About page](/about).`,
            ]}
          />
        </Prose>
      </Section>

      <Section name="Changes">
        <Prose>
          <Paras items={["NUSSU may update this page when the site adds or removes a service. Last updated 3 December 2026."]} />
        </Prose>
      </Section>

      <RelatedLinks
        links={[
          { label: "Accessibility", href: "/accessibility", text: "How the site works for everyone, and what to report." },
          { label: "About NUSSU", href: "/about", text: "Who runs this site." },
          { label: "FAQ", href: "/faq", text: "Short answers about NUSSU." },
        ]}
      />
    </Page>
  );
}
