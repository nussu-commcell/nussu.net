import { BlogIndex } from "@/components/blog/BlogIndex";
import { posts } from "@/content/blog";
import { campusMetadata } from "@/components/pages/campus/meta";

export const metadata = campusMetadata({
  title: "NUS Weekly Updates Blog | NUS Students' Union (NUSSU)",
  description: `All ${posts.length} weekly issues of This Week with NUSSU since January 2024: NUS events, recruitment and notices from NUSSU, clubs and halls, by year.`,
  path: "/blog",
  ogTitle: "NUS Weekly Updates",
  eyebrow: "Blog",
});

export default function BlogPage() {
  return <BlogIndex />;
}
