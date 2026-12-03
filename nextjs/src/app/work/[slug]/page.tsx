import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/shell/Page";
import { WorkDetail } from "@/components/work/WorkDetail";
import { work, workBySlug } from "@/content/work";
import { itemTitle } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => work.map((w) => ({ slug: w.slug }));

const summary = (s: string) => (s.length <= 160 ? s : s.slice(0, 157).replace(/\s+\S*$/, "") + "...");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = workBySlug((await params).slug);
  if (!item) return {};
  const title = itemTitle(item.title);
  const description = summary(item.description);
  const image = { url: item.cover.src, width: item.cover.width, height: item.cover.height, alt: item.cover.alt || item.title.trim() };
  return {
    title,
    description,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: { type: "website", title, description, url: `/work/${item.slug}`, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = workBySlug((await params).slug);
  if (!item) notFound();
  return (
    <Page nav="compact">
      <WorkDetail item={item} />
    </Page>
  );
}
