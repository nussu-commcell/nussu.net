import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Page } from "@/components/shell/Page";
import { BlogPostView } from "@/components/blog/BlogPostView";
import { posts, postBySlug } from "@/content/blog";
import { DEFAULT_DESCRIPTION, itemTitle } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = postBySlug((await params).slug);
  if (!post) return {};
  const title = itemTitle(post.title);
  const description = post.excerpt ?? DEFAULT_DESCRIPTION;
  const image = { url: post.image, width: 1024, height: 520, alt: post.title.trim() };
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "website", title, description, url: `/blog/${post.slug}`, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBySlug((await params).slug);
  if (!post) notFound();
  return (
    <Page nav="compact">
      <BlogPostView post={post} />
    </Page>
  );
}
