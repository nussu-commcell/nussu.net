import Link from "next/link";
import { Page } from "@/components/shell/Page";
import { FEEDBACK_URL } from "@/components/shell/data";
import {
  Breadcrumbs,
  CardGrid,
  EntityCard,
  FaqList,
  InfoList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
} from "@/components/ds";
import { EVENT_LINES, relatedCommittees, type Committee } from "@/content/committees";
import { posts } from "@/content/blog";
import { workBySlug } from "@/content/work";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Rich, faqEntries, plain } from "./rich";

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const firstSentence = (s: string) => s.slice(0, s.indexOf(". ") + 1) || s;

export function CommitteePage({ committee: c }: { committee: Committee }) {
  const path = `/committees/${c.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Committees", href: "/committees" },
    { label: c.name },
  ];
  const faq = faqEntries(c.faq);
  const isUnit = c.kind === "NUSSU unit";
  const info = [
    ...(c.cell ? [{ label: "Part of", value: c.cell }] : [{ label: "Type", value: isUnit ? "NUSSU unit" : "NUSSU committee" }]),
    ...(c.led ? [{ label: "Led by", value: c.led }] : []),
    ...(c.overseenBy ? [{ label: "Overseen by", value: c.overseenBy }] : []),
    { label: "For", value: c.serves },
  ];
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: c.name,
    url: `${SITE_URL}${path}`,
    description: plain(c.intro),
    parentOrganization: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    sameAs: c.links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
  };
  const siblings = relatedCommittees(c.slug);

  return (
    <Page laptop current="/about">
      <JsonLd data={[breadcrumbSchema(crumbs, path), faqSchema(faq), org]} />

      <PageIntro variant="article" eyebrow={isUnit ? "Unit" : "Committee"} title={c.name} lead={firstSentence(c.intro)} breadcrumbs={<Breadcrumbs items={crumbs} />} />

      <Section name="Overview" top="none">
        <InfoList items={info} />
        <Prose>
          <p>{c.intro}</p>
          <ul>
            {c.facts.map((f) => (
              <li key={f.text}>{f.text}</li>
            ))}
          </ul>
          <p>
            <Rich text={`Last checked ${fmt(c.updated)}. See all [NUSSU committees](/committees).`} />
          </p>
        </Prose>
      </Section>

      {c.activity && c.activity.length > 0 && (
        <Section name="Recent activity">
          <Prose>
            <p>From NUSSU&apos;s weekly emails and official channels, 2024 to 2026. Dates link to the weekly issue that carries an item; other items name the NUSSU channel and date.</p>
            <ul>
              {c.activity.map((a) => (
                <li key={a.text}>
                  {a.text}{" "}
                  <span>
                    (
                    {a.codes?.map((code, i) => {
                      const post = posts.find((p) => p.code === code);
                      const label = post ? post.date : code;
                      return (
                        <span key={code}>
                          {i > 0 && ", "}
                          {post ? <Link href={`/blog/${post.slug}`}>{label}</Link> : label}
                        </span>
                      );
                    })}
                    {a.codes && a.via ? "; " : null}
                    {a.via}
                    )
                  </span>
                </li>
              ))}
            </ul>
          </Prose>
        </Section>
      )}

      {c.events.length > 0 && (
        <Section name="Events">
          <CardGrid columns={2}>
            {c.events.map((slug) => {
              const line = EVENT_LINES[slug];
              const item = workBySlug(slug);
              if (!line) return null;
              return (
                <EntityCard
                  key={slug}
                  href={`/work/${slug}`}
                  title={line.label}
                  text={line.text}
                  tag="Event"
                  mark={line.label}
                  image={item ? { src: item.cover.src, alt: `${line.label} at NUS` } : undefined}
                />
              );
            })}
          </CardGrid>
        </Section>
      )}

      <Section name="How to join">
        <Prose>
          <p>{c.join}</p>
          <p>
            <Rich text="More ways in are on the [Get involved](/get-involved) page." />
          </p>
        </Prose>
      </Section>

      <Section name="Contact">
        <Prose>
          <ul>
            {c.links.map((l) => (
              <li key={l.url}>
                {l.url.startsWith("mailto:") ? (
                  <>
                    {l.label}: <a href={l.url}>{l.url.slice(7)}</a>
                  </>
                ) : (
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                )}
              </li>
            ))}
            <li>
              <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer">
                NUSSU feedback form
              </a>
            </li>
          </ul>
        </Prose>
      </Section>

      <Section name="Questions">
        <FaqList items={faq} />
      </Section>

      <RelatedLinks
        title="Related"
        bottom="default"
        links={[
          ...siblings.map((s) => ({ label: s.name, href: `/committees/${s.slug}`, text: firstSentence(s.intro) })),
          { label: "All committees", href: "/committees", text: "The committees, cells and units that make up NUSSU." },
          { label: "About NUSSU", href: "/about", text: "The Executive Committee, funds and constituent clubs." },
        ]}
      />
    </Page>
  );
}
