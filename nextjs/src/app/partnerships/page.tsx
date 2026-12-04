import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Gift, Handshake, Mail, Megaphone, Music, ShieldCheck, Sparkles, Users } from "lucide-react";
import { ADDRESS } from "@/components/shell/data";
import { Block, Channels, FeatureGrid, GuidePage, PHOTOS, Split, Stats, Timeline } from "@/components/blocks";
import { ABOUT_CRUMB, HOME_CRUMB, mailbox, roleLink } from "@/components/pages/about/data";
import { pageMetadata, titleFor } from "@/components/pages/about/meta";
import { Rich, faqEntries } from "@/components/pages/about/rich";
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
  const vpe = mailbox("Vice-President (External)");
  return (
    <GuidePage
      path={PATH}
      current="/about"
      crumbs={crumbs}
      schema={[contact]}
      hero={{
        eyebrow: "About",
        title: "Partnerships",
        lead: "NUSSU works with businesses and NUS offices to give students more.",
        chips: ["Sponsors", "Perks", "Events", "NUS offices"],
        actions: [
          { label: "Email the Vice-President (External)", href: `mailto:${vpe}` },
          { label: "Campus Life", href: "/campus-life", variant: "outlineLight" },
        ],
        image: PHOTOS.boothGame,
      }}
      facts={[
        { icon: Handshake, label: "Sponsors", value: "BizCom, under the External Cell" },
        { icon: Users, label: "Student Life Fair", value: "More than 200 student organisations" },
        { icon: Sparkles, label: "SPARKFEST", value: "2 September 2026, UTown Town Plaza" },
        { icon: Mail, label: "Contact", value: <a href={`mailto:${vpe}`}>Vice-President (External)</a> },
      ]}
      faq={faq}
      related={[
        { label: "BizCom", href: "/committees/bizcom", text: "The committee that works with sponsors." },
        { label: "Committees", href: "/committees", text: "All NUSSU committees and cells." },
        { label: "Campus Life", href: "/campus-life", text: "The events NUSSU runs through the year." },
        { label: "About NUSSU", href: "/about", text: "Roles and mailboxes." },
      ]}
      cta={{
        title: "Partner with NUSSU",
        text: "Email the Vice-President (External), who leads the External Cell.",
        primary: { label: "Send an email", href: `mailto:${vpe}` },
        secondary: { label: "About NUSSU", href: "/about" },
        image: PHOTOS.studentLifeFair2,
      }}
    >
      <Block id="sponsors" title="Sponsors" top="small">
        <FeatureGrid
          items={[
            {
              icon: Gift,
              title: "Freebies and giveaways",
              text: (
                <>
                  The NUSSU Business Committee, BizCom, engages sponsors to provide freebies and hosts online giveaways for students. It
                  sits under the External Cell, led by the Vice-President (External). See <Link href="/committees/bizcom">BizCom</Link>.
                </>
              ),
            },
            {
              icon: Megaphone,
              title: "Perk series",
              text: "BizCom runs perk series each term, such as Back to Sem, Mid-Term Perks, Perk Me Up and Exam and Summer editions, with giveaways and promo codes from partner brands, listed at bit.ly/nusperks.",
            },
            {
              icon: ShieldCheck,
              title: "Endorsement",
              text: "NUSSU states on each post that partner names and logos do not imply NUS or NUSSU endorsement.",
            },
          ]}
        />
      </Block>

      <Block id="sponsor-events" title="Sponsor events" tone="tint">
        <Timeline
          items={[
            { label: "15 April 2026", title: "Outreach Day", text: "A BizCom sponsor event." },
            { label: "2 September 2026", title: "SPARKFEST", text: "A BizCom sponsor event at UTown Town Plaza." },
            {
              label: "Until 10 December 2026",
              title: "BizCom is recruiting",
              text: "Corporate partnership and publicity roles.",
            },
          ]}
        />
      </Block>

      <Block id="events">
        <Split
          reverse
          image={PHOTOS.studentLifeFair}
          title="Events"
          points={[
            <>
              The <Link href="/work/student-life-fair">Student Life Fair</Link> typically gathers more than 200 student organisations
              and draws crowds of over 10,000 people across the event.
            </>,
            <>
              <Link href="/work/supernova">Supernova</Link> is an annual outdoor music and dance event.
            </>,
          ]}
          actions={[{ label: "Campus Life", href: "/campus-life" }]}
        >
          <p>NUSSU&rsquo;s large events draw big crowds.</p>
        </Split>
        <Stats
          items={[
            { value: "200+", label: "Student organisations at a typical Student Life Fair" },
            { value: "10,000+", label: "People across the Student Life Fair" },
          ]}
        />
      </Block>

      <Block id="partners-today" title="Partners today" tone="tint" intro={<Rich text="Funding details are on the [Funding](/funding) page." />}>
        <FeatureGrid
          columns={2}
          tone="blue"
          items={[
            { icon: Handshake, title: "Council Funding", text: "A partnership with NUSOne." },
            { icon: Building2, title: "Space Credits Fund", text: "Run with the Office of the Provost." },
            {
              icon: Building2,
              title: "NUS Sustainability Guide",
              text: "Made with the NUS Office of Student Affairs.",
              href: "/sustainability",
              more: "Sustainability",
            },
            {
              icon: Music,
              title: "Supernova",
              text: "Presented by the Office of Student Affairs and University Campus Infrastructure, and organised by NUSSU and the Cultural Activities Club.",
            },
          ]}
        />
      </Block>

      <Block
        id="contact"
        title="Contact"
        intro={
          <Rich text="Mailboxes change each year, so check the [About page](/about) for the current one." />
        }
      >
        <Channels columns={2} items={[{ kind: "email", label: "Vice-President (External)", value: vpe, href: `mailto:${vpe}` }]} />
      </Block>
    </GuidePage>
  );
}
