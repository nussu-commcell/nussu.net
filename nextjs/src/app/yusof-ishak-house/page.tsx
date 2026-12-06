import { YihPage } from "@/components/pages/campus/YihPage";
import { campusMetadata } from "@/components/pages/campus/meta";

export const metadata = campusMetadata({
  title: "Yusof Ishak House (YIH) NUS Guide | NUSSU",
  description: "Student guide to Yusof Ishak House: NUSSU on Level 4, the 15 Oct 2025 reopening, studios, open spaces and how to get there.",
  path: "/yusof-ishak-house",
  ogTitle: "Yusof Ishak House",
});

export default function YusofIshakHousePage() {
  return <YihPage />;
}
