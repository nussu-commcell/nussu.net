import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/shell/Page";
import { BlogPostView } from "@/components/blog/BlogPostView";
import { posts, postBySlug } from "@/content/blog";
import { JsonLd } from "@/components/ds/JsonLd";
import { breadcrumbsFor, seoMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  return seoMetadata(`/blog/${post.slug}`);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  return (
    <>
    <Page nav="compact">
      <BlogPostView post={post} />
    </Page>
    <JsonLd data={breadcrumbsFor(`/blog/${post.slug}`)} />
    </>
  );
}
