import { ClubsHub } from "@/components/pages/campus/ClubsHub";
import { campusMetadata } from "@/components/pages/campus/meta";

export const metadata = campusMetadata({
  title: "NUS CCAs, Clubs and Societies | NUSSU",
  description: "Find an NUS CCA: sports, arts, interest groups, faculty clubs and the 14 NUSSU constituent clubs, and how to join.",
  path: "/clubs",
  ogTitle: "NUS Clubs",
});

export default function ClubsPage() {
  return <ClubsHub />;
}
