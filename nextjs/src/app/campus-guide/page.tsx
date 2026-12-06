import { CampusGuide } from "@/components/pages/campus/CampusGuide";
import { campusMetadata } from "@/components/pages/campus/meta";

export const metadata = campusMetadata({
  title: "NUS Campus Guide: Address, UTown, Shuttle Bus",
  description: "Get around the NUS Kent Ridge campus: the NUSSU address, UTown, Yusof Ishak House, shuttle bus access and visitor tours.",
  path: "/campus-guide",
  ogTitle: "NUS Campus Guide",
});

export default function CampusGuidePage() {
  return <CampusGuide />;
}
