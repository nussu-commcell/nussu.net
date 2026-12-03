import type { FaqEntry } from "./FaqList";
import type { Crumb } from "./Breadcrumbs";
import { SITE_URL } from "@/lib/site";

const abs = (href: string) => (href.startsWith("http") ? href : `${SITE_URL}${href === "/" ? "" : href}`);

/** BreadcrumbList for the same items you pass to <Breadcrumbs/>. Items without an href use `currentPath`. */
export function breadcrumbSchema(items: Crumb[], currentPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: abs(c.href ?? currentPath),
    })),
  };
}

/** FAQPage for the same entries you pass to <FaqList/>. Entries whose answer is not text need `text`. */
export function faqSchema(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .map((e) => ({ q: e.q, a: e.text ?? (typeof e.a === "string" ? e.a : "") }))
      .filter((e) => e.a)
      .map((e) => ({ "@type": "Question", name: e.q, acceptedAnswer: { "@type": "Answer", text: e.a } })),
  };
}

/** Renders one or more schema.org objects as JSON-LD. Put it anywhere in the page. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
