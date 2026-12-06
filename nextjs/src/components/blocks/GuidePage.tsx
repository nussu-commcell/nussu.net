import type { ComponentProps, ReactNode } from "react";
import { Page } from "@/components/shell/Page";
import { Breadcrumbs, FaqList, JsonLd, breadcrumbSchema, faqSchema, type Crumb, type FaqEntry } from "@/components/ds";
import { Block, CtaBanner, LinkPills, PhotoHero, QuickFacts, RelatedCards, type Action, type Fact, type RelatedItem } from "./Blocks";
import type { Photo } from "./photos";
import { completeRelated } from "@/content/pages";

export type Source = { label: string; href: string };

/**
 * Frame for every designed page (hub, guide, entity, legal): breadcrumbs and photo hero, the quick-facts panel,
 * the page's own blocks (children), then FAQ, sources, related pages as photo cards and the orange closing band.
 * Schema: BreadcrumbList, FAQPage (when there is a FAQ) and any `schema` objects the page adds.
 */
export function GuidePage({
  path,
  current,
  crumbs,
  hero,
  facts,
  children,
  faq,
  faqTitle = "Questions",
  sources,
  sourcesNote,
  related,
  relatedTitle = "Related pages",
  relatedCount = 4,
  cta,
  schema = [],
}: {
  path: string;
  /** Menu entry shown in orange (the parent page). */
  current: string;
  crumbs: Crumb[];
  hero: Omit<ComponentProps<typeof PhotoHero>, "breadcrumbs">;
  facts?: Fact[];
  children?: ReactNode;
  faq?: FaqEntry[];
  faqTitle?: string;
  sources?: Source[];
  /** Optional line under the Sources title (none by default). */
  sourcesNote?: string;
  related?: RelatedItem[];
  relatedTitle?: string;
  /** Cards in the related block: 4 (one row) on guides, 8 (two rows) on hubs. */
  relatedCount?: 4 | 8;
  cta?: { title: string; text?: ReactNode; primary: Action; secondary?: Action; image?: Photo };
  schema?: object[];
}) {
  const data: object[] = [breadcrumbSchema(crumbs, path)];
  if (faq?.length) data.push(faqSchema(faq));
  data.push(...schema);
  return (
    <Page laptop current={current}>
      <JsonLd data={data} />
      <PhotoHero {...hero} breadcrumbs={<Breadcrumbs items={crumbs} />} />
      {facts && facts.length > 0 && (
        <Block>
          <QuickFacts items={facts} />
        </Block>
      )}
      {children}
      {faq && faq.length > 0 && (
        <Block id="questions" title={faqTitle}>
          <FaqList items={faq} capitalize={false} />
        </Block>
      )}
      {sources && sources.length > 0 && (
        <Block id="sources" title="Sources" intro={sourcesNote}>
          <LinkPills items={sources} />
        </Block>
      )}
      {related && related.length > 0 && (
        <Block id="related" title={relatedTitle}>
          {/* Four or eight cards, so the rows are full (4 / 2x2 / 1 per row). */}
          <RelatedCards items={completeRelated(related, path, relatedCount)} columns={4} />
        </Block>
      )}
      {cta ? <CtaBanner {...cta} /> : <Block bottom="default" />}
    </Page>
  );
}
