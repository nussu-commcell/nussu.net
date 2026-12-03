import Link from "next/link";
import type { Metadata } from "next";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  Button,
  CardGrid,
  CtaBand,
  EntityCard,
  FaqList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
  type FaqEntry,
} from "@/components/ds";
import { pageMeta } from "@/components/pages/freshman/meta";
import { OSA_OPTIONS, halls, plainIntro } from "@/content/halls";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  label: "Halls",
  description: "The six NUS halls of residence on the NUSSU Council: Eusoff, Kent Ridge, King Edward VII, Raffles, Sheares and Temasek, and how to apply.",
  path: "/halls",
  eyebrow: "Freshman",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Freshman", href: "/freshman" }, { label: "Halls" }];

const faq: FaqEntry[] = [
  { q: "How many halls does NUS have?", a: "Six halls of residence: Eusoff, Kent Ridge, King Edward VII, Raffles, Sheares and Temasek." },
  { q: "Are halls part of NUSSU?", a: "Yes. The six halls are listed on the NUSSU About page as associate bodies, together with residential colleges. NUSSU has also confirmed the four Houses and Acacia College." },
  { q: "Who handles hostel applications?", a: "The NUS Office of Student Affairs (OSA), not NUSSU." },
  { q: "Is a meal plan compulsory?", a: "OSA lists a compulsory meal plan for halls of residence and for residential colleges." },
  { q: "Which hall is best?", a: "That depends on what you want. Compare the pages here, watch each hall's virtual tour and talk to residents at Open House." },
];

const text = plainIntro;

export default function HallsPage() {
  return (
    <Page laptop current="/freshman">
      <JsonLd
        data={[
          breadcrumbSchema(crumbs, "/halls"),
          faqSchema(faq),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "NUS halls of residence",
            itemListElement: halls.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.name, url: `${SITE_URL}/halls/${h.slug}` })),
          },
        ]}
      />

      <PageIntro
        eyebrow="Freshman"
        title="NUS Halls"
        lead="Six halls of residence sit on the NUSSU Council. Start here if you are choosing where to live."
        breadcrumbs={<Breadcrumbs items={crumbs} />}
        actions={
          <>
            <Button href="#halls" arrow>
              See the halls
            </Button>
            <Button href="/colleges" variant="outline">
              Residential colleges
            </Button>
          </>
        }
      />

      <Section name="Overview" width="narrow">
        <Prose>
          <p>
            The NUS Office of Student Affairs (OSA) groups on-campus homes into four types: halls of residence, houses, residential colleges and student
            residences. Living on campus puts you close to classes, sports facilities and libraries, in a multinational community.
          </p>
          <p>
            NUS has six halls of residence, four <Link href="/houses">Houses</Link> and five <Link href="/colleges">residential colleges</Link>. All fifteen sit on
            the NUSSU Council as associate bodies: the About page lists the six halls and four colleges, and NUSSU has confirmed the four Houses and Acacia College.
            Halls compete in the Inter-Hall Games, take part in RAG &amp; Flag and run their own orientation camps.
          </p>
        </Prose>
      </Section>

      <Section id="halls" name="Halls">
        <CardGrid columns={3}>
          {halls.map((h) => (
            <EntityCard key={h.slug} href={`/halls/${h.slug}`} title={h.name} text={text(h.intro)} tag="Hall of residence" mark={h.short} />
          ))}
        </CardGrid>
      </Section>

      <Section name="Choosing" width="narrow">
        <Prose>
          <p>OSA&apos;s own summary of the options shows the main differences.</p>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Halls</th>
                <th>Residential colleges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Meal plan</td>
                <td>Compulsory</td>
                <td>Compulsory</td>
              </tr>
              <tr>
                <td>Academic programme</td>
                <td>Optional</td>
                <td>Compulsory, not for exchange students</td>
              </tr>
              <tr>
                <td>Toilets</td>
                <td>Common</td>
                <td>Common and shared</td>
              </tr>
            </tbody>
          </table>
          <p>Ask yourself:</p>
          <ol>
            <li>Do you want classes built into daily life, or an optional programme?</li>
            <li>Do you want sport, performing arts, leadership or community work? Every hall runs teams and committees in these.</li>
            <li>Which hall has the traditions you like? Read its page and watch its virtual tour.</li>
            <li>How close do you want to be to your faculty and to UTown?</li>
          </ol>
          <p>
            Visit during <Link href="/open-house">Open House</Link>, when OSA Residential Life has a booth, and ask residents what a normal week looks like.
          </p>
        </Prose>
      </Section>

      <Section name="Applying" width="narrow">
        <Prose>
          <p>
            Hostel and college applications run through OSA, not NUSSU. OSA publishes the application windows, the Joint Residential College Admission (JRCA)
            portal for colleges and the appeal routes for people who miss a window.
          </p>
        </Prose>
        <Button href={OSA_OPTIONS} arrow>
          OSA hostel options
        </Button>
      </Section>

      <Section name="Hall life" width="narrow">
        <Prose>
          <ul>
            <li>
              <strong>Orientation camps.</strong> In the 2026 programme, Hostels&apos; Engagement Camps ran from 2 to 12 June and Orientation Week (Hostels) Camps from
              28 July to 2 August.
            </li>
            <li>
              <strong>RAG &amp; Flag.</strong> Hostels collect donations on Flag Day (1 August in 2026) and perform on RAG Day (8 August 2026, UTown). See{" "}
              <Link href="/work/rag-flag">RAG &amp; Flag</Link>.
            </li>
            <li>
              <strong>Inter-Hall Games.</strong> Halls compete in the Inter-Hall Games (IHG), and colleges in the Inter-College Games (ICG).
            </li>
          </ul>
          <p>
            The <Link href="/freshman-guide">freshman guide</Link> puts the signature events in order, week by week.
          </p>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          { label: "Houses", href: "/houses", text: "Helix, LightHouse, Pioneer and Valour" },
          { label: "Residential colleges", href: "/colleges", text: "CAPT, RC4, Tembusu, Ridge View and Acacia" },
          { label: "Freshman guide", href: "/freshman-guide", text: "Camps and events from June to August" },
          { label: "Open House", href: "/open-house", text: "Meet residents and ask your questions" },
          { label: "About NUSSU", href: "/about", text: "Who the associate bodies are" },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Apply through OSA"
        text="Hostel applications run through the NUS Office of Student Affairs."
        primary={{ label: "OSA hostel options", href: OSA_OPTIONS }}
        secondary={{ label: "Residential colleges", href: "/colleges" }}
      />
    </Page>
  );
}
