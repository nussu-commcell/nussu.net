import type { ReactNode } from "react";
import { Page } from "@/components/shell/Page";
import {
  Breadcrumbs,
  CtaBand,
  FaqList,
  JsonLd,
  PageIntro,
  Prose,
  RelatedLinks,
  Section,
  breadcrumbSchema,
  faqSchema,
  type CtaLink,
  type FaqEntry,
  type RelatedLink,
} from "@/components/ds";

export type Source = { label: string; href: string };

/**
 * Shared frame for the Resources guides: breadcrumbs (Home, Resources, this page), intro, the page's own sections
 * (children), FAQ, sources, related links and a closing call to action. Schema: BreadcrumbList, FAQPage and any
 * `schema` objects the page adds.
 */
export function ResourceGuide({
  path,
  label,
  lead,
  children,
  faq,
  sources,
  related,
  cta,
  schema = [],
}: {
  path: string;
  label: string;
  lead: string;
  children: ReactNode;
  faq: FaqEntry[];
  sources: Source[];
  related: RelatedLink[];
  cta: { title: string; text?: string; primary: CtaLink; secondary?: CtaLink };
  schema?: object[];
}) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Resources", href: "/resources" },
    { label: label },
  ];
  return (
    <Page laptop current="/resources">
      <JsonLd
        data={[breadcrumbSchema(crumbs, path), faqSchema(faq), ...schema]}
      />
      <PageIntro
        eyebrow="Resources"
        title={label}
        lead={lead}
        breadcrumbs={<Breadcrumbs items={crumbs} />}
      />
      {children}
      <Section name="Questions">
        <FaqList items={faq} />
      </Section>
      <Section name="Sources">
        <Prose>
          <ul>
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Prose>
      </Section>
      <RelatedLinks links={related} />
      <CtaBand
        eyebrow="NUSSU"
        title={cta.title}
        text={cta.text}
        primary={cta.primary}
        secondary={cta.secondary}
      />
    </Page>
  );
}
