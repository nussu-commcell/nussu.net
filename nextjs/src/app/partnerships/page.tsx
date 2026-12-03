import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import { ADDRESS } from "@/components/shell/data";
import { Breadcrumbs, FaqList, JsonLd, PageIntro, Prose, RelatedLinks, Section, breadcrumbSchema, faqSchema } from "@/components/ds";
import { ABOUT_CRUMB, HOME_CRUMB, mailbox, roleLink } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Bullets, Paras, faqEntries } from "@/components/pages/about/rich";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = "/partnerships";
const crumbs = [HOME_CRUMB, ABOUT_CRUMB, { label: "Partnerships" }];

export const metadata: Metadata = pageMetadata({
  title: titleFor("Partnerships"),
  description: "Partner with the NUS Students' Union: sponsors, giveaways, events and programmes that reach NUS undergraduates.",
  path: PATH,
  ogTitle: "Partnerships",
  section: "About",
});

const faq = faqEntries([
  { q: "Who handles sponsors?", a: `The NUSSU Business Committee, BizCom, under the External Cell. The ${roleLink("Vice-President (External)")} leads the External Cell. See [BizCom](/committees/bizcom).` },
  { q: "Which events can a partner reach?", a: "NUSSU's large events: the [Student Life Fair](/work/student-life-fair), [Supernova](/work/supernova), [Union Camp](/work/union-camp) and [RAG & Flag](/work/rag-flag)." },
  { q: "Where is NUSSU based?", a: `${ADDRESS}. See [Yusof Ishak House](/yusof-ishak-house).` },
]);

export default function PartnershipsPage() {
  const contact = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Partnerships",
    url: `${SITE_URL}${PATH}`,
    about: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, PATH), faqSchema(faq), contact]} />

      <PageIntro
        variant="article"
        eyebrow="About"
        title="Partnerships"
        lead="NUSSU works with businesses and NUS offices to give students more."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />

      <Section name="Sponsors" top="none">
        <Prose>
          <Paras
            items={[
              "The NUSSU Business Committee, BizCom, engages sponsors to provide freebies and hosts online giveaways for students. It sits under the External Cell, led by the Vice-President (External). See [BizCom](/committees/bizcom).",
              "BizCom runs perk series each term, such as Back to Sem, Mid-Term Perks, Perk Me Up and Exam and Summer editions, with giveaways and promo codes from partner brands, listed at bit.ly/nusperks. It also runs sponsor events: SPARKFEST on 2 September 2026 at UTown Town Plaza, and an Outreach Day on 15 April 2026. NUSSU states on each post that partner names and logos do not imply NUS or NUSSU endorsement. BizCom is recruiting corporate partnership and publicity roles until 10 December 2026.",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Events">
        <Prose>
          <Paras
            items={[
              "NUSSU's large events draw big crowds. The [Student Life Fair](/work/student-life-fair) typically gathers more than 200 student organisations and draws crowds of over 10,000 people across the event. [Supernova](/work/supernova) is an annual outdoor music and dance event. See [Campus Life](/campus-life).",
            ]}
          />
        </Prose>
      </Section>

      <Section name="Partners today">
        <Prose>
          <Bullets
            items={[
              "Council Funding: a partnership with NUSOne.",
              "Space Credits Fund: with the Office of the Provost.",
              "NUS Sustainability Guide: with the NUS Office of Student Affairs. See [Sustainability](/sustainability).",
              "Supernova: presented by the Office of Student Affairs and University Campus Infrastructure, and organised by NUSSU and the Cultural Activities Club.",
            ]}
          />
          <Paras items={["Funding details are on the [Funding](/funding) page."]} />
        </Prose>
      </Section>

      <Section name="Contact">
        <Prose>
          <Paras
            items={[
              `Email the Vice-President (External): [${mailbox("Vice-President (External)")}](mailto:${mailbox("Vice-President (External)")}). Mailboxes change each year, so check the [About page](/about) for the current one.`,
            ]}
          />
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} />
      </Section>

      <RelatedLinks
        links={[
          { label: "BizCom", href: "/committees/bizcom", text: "The committee that works with sponsors." },
          { label: "Committees", href: "/committees", text: "All NUSSU committees and cells." },
          { label: "Campus Life", href: "/campus-life", text: "The events NUSSU runs through the year." },
          { label: "About NUSSU", href: "/about", text: "Roles and mailboxes." },
        ]}
      />
    </Page>
  );
}
