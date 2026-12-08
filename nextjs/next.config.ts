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
