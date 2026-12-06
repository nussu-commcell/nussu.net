import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EVENT_YEARS, EventsYear, yearSummary } from "@/components/blog/EventsYear";
import { campusMetadata } from "@/components/pages/campus/meta";
import { pageTitle } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => EVENT_YEARS.map((y) => ({ year: String(y) }));

const valid = (y: string) => EVENT_YEARS.find((v) => String(v) === y);

export async function generateMetadata({ params }: { params: Promise<{ year: string }> }): Promise<Metadata> {
  const year = valid((await params).year);
  if (!year) return {};
  const { nussu, others, issues } = yearSummary(year);
  return campusMetadata({
    title: pageTitle(`NUS Events ${year}`),
    description: `NUS events ${year}: ${nussu.length} NUSSU items and ${others.length} club, hall and student group events, from ${issues.length} weekly issues.`,
    path: `/events/${year}`,
    ogTitle: `NUS Events ${year}`,
    eyebrow: "Events",
  });
}

export default async function EventsYearPage({ params }: { params: Promise<{ year: string }> }) {
  const year = valid((await params).year);
  if (!year) notFound();
  return <EventsYear year={year} />;
}
