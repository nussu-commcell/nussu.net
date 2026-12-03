import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: { unoptimized: true },
  async rewrites() {
    // The standalone campus tour page (plain HTML, not from Framer) keeps its URL.
    return [{ source: "/campus-tour", destination: "/campus-tour.html" }];
  },
  async redirects() {
    return [
      // Old Netlify _redirects: bogus nested paths from Framer's relative links.
      { source: "/work/work/freshman", destination: "/freshman", permanent: true },
      { source: "/work/work/:path*", destination: "/work/:path*", permanent: true },
      { source: "/blog/work/:path*", destination: "/work/:path*", permanent: true },
      // Listed in the old sitemap but never existed on the Framer site (404): send to the home page.
      { source: "/work", destination: "/", permanent: true },
      { source: "/blog", destination: "/resources", permanent: true },
      { source: "/nus120-merch", destination: "/", permanent: true },
      { source: "/campus-tour.html", destination: "/campus-tour", permanent: true },
    ];
  },
};

export default nextConfig;
