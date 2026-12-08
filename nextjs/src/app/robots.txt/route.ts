import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/* Plain robots.txt with a Content-Signal line (contentsignals.org): search and AI answers allowed,
   model training not. A route handler because the Metadata API cannot emit custom lines. */
export function GET() {
  const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
