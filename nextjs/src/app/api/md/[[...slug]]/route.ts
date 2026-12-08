import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

/* Markdown copy of a page for agents. Reached by an `Accept: text/markdown` request (src/proxy.ts) or by
   adding .md to a page URL (next.config.ts rewrite). It reads the page's own HTML and keeps the <main> part. */

const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘" };
const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return entities[e.toLowerCase()] ?? m;
  });

function toMarkdown(html: string): string {
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  let s = main
    .replace(/<(script|style|svg|noscript|template|canvas|video|picture)[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  s = s.replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href: string, t: string) => {
    const text = t.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const url = href.startsWith("/") ? SITE_URL + href : href;
    return /^(https?:|mailto:|tel:)/.test(url) ? `[${text}](${url})` : text;
  });
  s = s.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, l: string, t: string) => `\n\n${"#".repeat(Number(l))} ${t}\n\n`);
  s = s
    .replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|section|ul|ol|tr|article|header|footer|figure|dl)>/gi, "\n\n")
    .replace(/<[^>]+>/g, "");
  return (
    decode(s)
      .split("\n")
      .map((l) => l.replace(/[ \t]+/g, " ").trimEnd())
      .filter((l) => l !== "-")
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
}

export async function GET(req: Request, ctx: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await ctx.params;
  const path = "/" + slug.join("/").replace(/\.md$/, "").replace(/^index$/, "");
  if (path.includes("..") || path.startsWith("//") || path.startsWith("/api")) return new Response("Not found\n", { status: 404 });
  const res = await fetch(new URL(req.url).origin + path, { headers: { accept: "text/html" } });
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.includes("text/html")) return new Response("Not found\n", { status: 404 });
  const md = toMarkdown(await res.text());
  return new Response(md, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      vary: "Accept",
      "cache-control": "public, max-age=0, s-maxage=3600",
      "x-markdown-tokens": String(Math.ceil(md.length / 4)),
    },
  });
}
