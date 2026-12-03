import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/shell/Page";
import { BlogPostView } from "@/components/blog/BlogPostView";
import { posts, postBySlug } from "@/content/blog";
import { JsonLd, breadcrumbSchema } from "@/components/ds";
import { postMetadata, postSchema } from "@/lib/blog-seo";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  return postMetadata(post);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const crumbs = [{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title, href: path }];
  return (
    <>
      <Page nav="compact">
        <BlogPostView post={post} />
      </Page>
      <JsonLd data={[breadcrumbSchema(crumbs, path), postSchema(post)]} />
    </>
  );
}
