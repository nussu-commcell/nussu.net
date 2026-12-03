import Link from "next/link";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  FaqList,
  InfoList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
  type FaqEntry,
} from "@/components/ds";
import { relatedClubs, type Club } from "@/content/clubs";
import { workBySlug } from "@/content/work";
import { SITE_URL } from "@/lib/site";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const workName: Record<string, string> = {
  "rag-flag": "RAG & Flag",
  "student-life-fair": "Student Life Fair",
  "supernova": "Supernova",
  "union-camp": "Union Camp",
  "exam-welfare-pack": "Exam Welfare Pack",
  "freshman-welfare-gift": "Freshman Welfare Gift",
};

export function ClubPage({ club }: { club: Club }) {
  const path = `/clubs/${club.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Campus Life", href: "/campus-life" },
    { label: "Clubs", href: "/clubs" },
    { label: club.name },
  ];
  const faq: FaqEntry[] = [
    { q: `What is the ${club.short}?`, a: club.intro },
    {
      q: "Who can take part?",
      a: `${cap(club.serves)}.${club.kind === "open club" ? " Membership is optional." : " Members of the faculty belong to the club automatically."}`,
    },
    { q: "How do I join?", a: club.join },
  ];
  const events = club.events.filter((s) => workBySlug(s));
  const siblings = relatedClubs(club.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: club.name,
    url: `${SITE_URL}${path}`,
    description: club.seo.description,
    parentOrganization: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL },
    sameAs: club.links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
  };
  const info = [
    { label: "Type", value: club.kind === "faculty club" ? "Faculty club" : "Open club" },
    { label: "For", value: cap(club.serves) },
    { label: "Part of", value: "NUS Students' Union" },
  ];

  return (
    <Page laptop current="/campus-life">
      <JsonLd data={[breadcrumbSchema(crumbs, path), faqSchema(faq), schema]} />
      <PageIntro variant="article" eyebrow="Constituent club" title={club.name} lead={club.intro} breadcrumbs={<Breadcrumbs items={crumbs} />} />

      <Section name="At a glance" top="none">
        <InfoList items={info} columns={3} />
      </Section>

      {club.facts.length > 0 && (
        <Section name="What it does">
          <Prose>
            <ul>
              {club.facts.map((f) => (
                <li key={f.text}>{f.text}</li>
              ))}
            </ul>
          </Prose>
        </Section>
      )}

      {club.flagship.length > 0 && (
        <Section name="Events">
          <Prose>
            <ul>
              {club.flagship.map((f) => (
                <li key={f.text}>{f.text}</li>
              ))}
            </ul>
          </Prose>
        </Section>
      )}

      <Section name="How to join">
        <Prose>
          <p>{club.join}</p>
          <p>
            Browse every group on{" "}
            <a href="https://nusync.nus.edu.sg/club_signup" target="_blank" rel="noopener">
              NUSync&apos;s club sign-up page
            </a>
            , or meet clubs in person at the <Link href="/work/student-life-fair">Student Life Fair</Link>.
          </p>
        </Prose>
      </Section>

      {club.links.length > 0 && (
        <Section name="Contact">
          <Prose>
            <ul>
              {club.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                NUSSU feedback form, in the footer of every page of this site.
              </li>
            </ul>
          </Prose>
        </Section>
      )}

      <Section name="Questions">
        <FaqList items={faq} openFirst />
      </Section>

      <RelatedLinks
        links={[
          ...siblings.map((c) => ({ label: c.name, href: `/clubs/${c.slug}`, text: `For ${c.serves}` })),
          ...events.map((s) => ({ label: workName[s] ?? s, href: `/work/${s}`, text: "NUSSU event" })),
          { label: "All NUSSU clubs", href: "/clubs", text: "The 14 constituent clubs and how to join a CCA" },
          { label: "About NUSSU", href: "/about" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
