import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubPage } from "@/components/pages/campus/ClubPage";
import { campusMetadata } from "@/components/pages/campus/meta";
import { clubBySlug, clubs } from "@/content/clubs";

export const dynamicParams = false;
export const generateStaticParams = () => clubs.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const club = clubBySlug((await params).slug);
  if (!club) return {};
  return campusMetadata({ title: club.seo.title, description: club.seo.description, path: `/clubs/${club.slug}`, ogTitle: club.short, eyebrow: "NUSSU club" });
}

export default async function ClubRoute({ params }: { params: Promise<{ slug: string }> }) {
  const club = clubBySlug((await params).slug);
  if (!club) notFound();
  return <ClubPage club={club} />;
}
