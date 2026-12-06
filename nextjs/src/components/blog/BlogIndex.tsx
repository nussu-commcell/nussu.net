import { Page } from "@/components/shell/Page";
import { Breadcrumbs, Button, JsonLd, PageIntro, RelatedLinks, Section, breadcrumbSchema } from "@/components/ds";
import { posts, postsInYear, years } from "@/content/blog";
import { SITE_URL } from "@/lib/site";
import { PostList } from "./PostList";

export const blogCrumbs = [{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Blog" }];

/** /blog: every weekly issue, newest first, one section per year. */
export function BlogIndex() {
  const first = posts[posts.length - 1];
  const last = posts[0];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog`,
    name: "NUSSU weekly updates",
    url: `${SITE_URL}/blog`,
    inLanguage: "en-SG",
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: posts.slice(0, 20).map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.iso })),
  };
  return (
    <Page laptop current="/resources">
      <JsonLd data={[breadcrumbSchema(blogCrumbs, "/blog"), schema]} />
      <PageIntro
        variant="article"
        eyebrow="Weekly updates"
        title="Blog"
        lead={`All ${posts.length} issues of This Week with NUSSU, from ${first.date} to ${last.date}: events, recruitment and notices from NUSSU, clubs, halls and other NUS groups.`}
        breadcrumbs={<Breadcrumbs items={blogCrumbs} />}
        actions={
          <>
            {years.map((y) => (
              <Button key={y} href={`#y${y}`} variant="outline">
                {String(y)}
              </Button>
            ))}
          </>
        }
      />
      {years.map((y, i) => (
        <Section key={y} id={`y${y}`} name={String(y)} top={i === 0 ? "none" : "default"}>
          <PostList posts={postsInYear(y)} />
        </Section>
      ))}
      <RelatedLinks
        links={[
          { label: "Events", href: "/events", text: "What NUSSU runs, and the year archives of events" },
          { label: "Get involved", href: "/get-involved", text: "Recruitment calendar for NUSSU and clubs" },
          { label: "Resources", href: "/resources", text: "Guides for new students" },
        ]}
        bottom="default"
      />
    </Page>
  );
}
