import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/shell/Page";
import { WorkDetail } from "@/components/work/WorkDetail";
import { work, workBySlug } from "@/content/work";
import { JsonLd } from "@/components/ds/JsonLd";
import { RelatedLinks } from "@/components/ds/RelatedLinks";
import { SITE_URL } from "@/lib/site";
import { SEO, abs, breadcrumbsFor, orgRef, seoMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => work.map((w) => ({ slug: w.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = workBySlug((await params).slug);
  if (!item) return {};
  const image = { url: item.cover.src, width: item.cover.width, height: item.cover.height, alt: item.cover.alt || item.title.trim() };
  return seoMetadata(`/work/${item.slug}`, image);
}

/** Dates and places as printed on each page. Student Life Fair, Freshman Welfare Gift and Exam Welfare Pack have no reliable date, so they are CreativeWork. */
const EVENTS: Record<string, { name: string; start: string; end?: string; place: string }> = {
  "rag-flag": { name: "NUSSU RAG & Flag 2025: RAG Day", start: "2025-08-08", place: "NUS UTown Green" },
  "union-camp": { name: "NUSSU Union Camp 2025", start: "2025-07-11", end: "2025-07-13", place: "Across NUS Campus" },
  supernova: { name: "NUSSU Supernova 2025", start: "2025-08-15", place: "NUS UTown Green" },
};

function workSchema(item: NonNullable<ReturnType<typeof workBySlug>>) {
  const url = abs(`/work/${item.slug}`);
  const image = abs(item.cover.src);
  const description = SEO[`/work/${item.slug}`].description;
  const ev = EVENTS[item.slug];
  if (ev) {
    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: ev.name,
      description,
      startDate: ev.start,
      ...(ev.end ? { endDate: ev.end } : {}),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: ev.place, address: { "@type": "PostalAddress", addressLocality: "Singapore", addressCountry: "SG" } },
      image: [image],
      url,
      organizer: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL, ...orgRef },
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title.trim(),
    description,
    image,
    url,
    inLanguage: "en-SG",
    publisher: { "@type": "Organization", name: "NUS Students' Union (NUSSU)", url: SITE_URL, ...orgRef },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = workBySlug((await params).slug);
  if (!item) notFound();
  return (
    <>
    <Page nav="compact">
      <WorkDetail item={item} />
      <RelatedLinks title="Run by" links={item.runBy} top="none" bottom="default" />
    </Page>
    <JsonLd data={[breadcrumbsFor(`/work/${item.slug}`), workSchema(item)]} />
    </>
  );
}
