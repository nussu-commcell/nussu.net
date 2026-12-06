import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResidencePage } from "@/components/pages/freshman/ResidencePage";
import { pageMeta } from "@/components/pages/freshman/meta";
import { houseBySlug, houses } from "@/content/houses";

export const dynamicParams = false;
export const generateStaticParams = () => houses.map((h) => ({ slug: h.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = houseBySlug((await params).slug);
  if (!e) return {};
  return pageMeta({ label: e.seo.title, description: e.seo.description, path: `/houses/${e.slug}`, eyebrow: "Houses" });
}

export default async function HousePage({ params }: { params: Promise<{ slug: string }> }) {
  const e = houseBySlug((await params).slug);
  if (!e) notFound();
  return <ResidencePage entity={e} />;
}
