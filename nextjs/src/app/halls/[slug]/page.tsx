import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResidencePage } from "@/components/pages/freshman/ResidencePage";
import { pageMeta } from "@/components/pages/freshman/meta";
import { hallBySlug, halls } from "@/content/halls";

export const dynamicParams = false;
export const generateStaticParams = () => halls.map((h) => ({ slug: h.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = hallBySlug((await params).slug);
  if (!e) return {};
  return pageMeta({ label: e.seo.title, description: e.seo.description, path: `/halls/${e.slug}`, eyebrow: "Halls" });
}

export default async function HallPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = hallBySlug((await params).slug);
  if (!e) notFound();
  return <ResidencePage entity={e} />;
}
