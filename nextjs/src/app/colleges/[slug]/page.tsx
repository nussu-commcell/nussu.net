import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResidencePage } from "@/components/pages/freshman/ResidencePage";
import { pageMeta } from "@/components/pages/freshman/meta";
import { collegeBySlug, colleges } from "@/content/colleges";

export const dynamicParams = false;
export const generateStaticParams = () => colleges.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = collegeBySlug((await params).slug);
  if (!e) return {};
  return pageMeta({ label: e.seo.title, description: e.seo.description, path: `/colleges/${e.slug}`, eyebrow: "Colleges" });
}

export default async function CollegePage({ params }: { params: Promise<{ slug: string }> }) {
  const e = collegeBySlug((await params).slug);
  if (!e) notFound();
  return <ResidencePage entity={e} />;
}
