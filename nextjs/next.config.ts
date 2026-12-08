import type { NextConfig } from "next";

/* Baseline security headers. The CSP is report-only, so nothing is blocked. */
const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy-Report-Only", value: "default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval'; frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS },];
  },
  trailingSlash: false,
  images: { unoptimized: true },
  async rewrites() {
    // Markdown copy of any page: /about.md, /index.md for the home page.
    return [
      { source: "/index.md", destination: "/api/md" },
      { source: "/:slug(.+)\\.md", destination: "/api/md/:slug" },
    ];
  },
  async headers() {
    return [
      // Agents find the markdown copy and llms.txt from the response headers (RFC 8288).
      { source: "/", headers: [{ key: "Link", value: '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"' }] },
      { source: "/:path((?!api|_next|metrics|og|framer|fonts|images|broadcasts|data|index\\.md).+)", headers: [{ key: "Link", value: '</:path.md>; rel="alternate"; type="text/markdown"' }] },
    ];
  },
  async redirects() {
    return [
      // Old Netlify _redirects: bogus nested paths from Framer's relative links.
      { source: "/work/work/freshman", destination: "/freshman", permanent: true },
      { source: "/work/work/:path*", destination: "/work/:path*", permanent: true },
      { source: "/blog/work/:path*", destination: "/work/:path*", permanent: true },
      // Listed in the old sitemap but never existed on the Framer site (404): send to the home page.
      { source: "/work", destination: "/", permanent: true },
      { source: "/nus120-merch", destination: "/", permanent: true },
      { source: "/campus-tour.html", destination: "/campus-tour", permanent: true },
    ];
  },
};

export default nextConfig;
