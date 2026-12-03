import { EventsHub } from "@/components/pages/campus/EventsHub";
import { campusMetadata } from "@/components/pages/campus/meta";

export const metadata = campusMetadata({
  title: "NUSSU Events | NUS Students' Union",
  description: "NUS events run by NUSSU: RAG & Flag, Union Camp, Student Life Fair, Supernova and welfare packs, with 2026 dates.",
  path: "/events",
  ogTitle: "NUSSU Events",
});

export default function EventsPage() {
  return <EventsHub />;
}
