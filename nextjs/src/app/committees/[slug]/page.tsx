import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { committeeBySlug, committees } from "@/content/committees";
import { CommitteePage } from "@/components/pages/about/CommitteePage";
import { pageTitle } from "@/lib/site";
import { pageMetadata } from "@/components/pages/about/meta";

export const dynamicParams = false;
export const generateStaticParams = () => committees.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = committeeBySlug((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: pageTitle(c.seo.title), description: c.seo.description, path: `/committees/${c.slug}`, ogTitle: c.name, section: "Committees" });
}

export default async function Committee({ params }: { params: Promise<{ slug: string }> }) {
  const c = committeeBySlug((await params).slug);
  if (!c) notFound();
  return <CommitteePage committee={c} />;
}
