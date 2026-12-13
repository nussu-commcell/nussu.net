import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_URL, DEFAULT_TITLE, DEFAULT_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { JsonLd } from "@/components/ds/JsonLd";
import { OG_SIZE, ogImagePath, siteSchema } from "@/lib/seo";
import { CLARITY_LOADER } from "@/lib/measurement";
import { PostHogLoader } from "@/components/measurement/PostHogLoader";
import { OutboundClicks } from "@/components/measurement/OutboundClicks";

const OG_IMAGE = { url: ogImagePath("NUS Students' Union (NUSSU)", "Events and student welfare"), ...OG_SIZE, alt: SITE_NAME };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  icons: { icon: "/framer/YcXlLszyuz7DSyLYTY82QGRYaM.png", apple: "/framer/YcXlLszyuz7DSyLYTY82QGRYaM.png" },
  openGraph: { type: "website", siteName: SITE_NAME, title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [OG_IMAGE.url] },
  // Preview deployments set SITE_NOINDEX=1 so they never compete with nussu.net in search.
  robots: process.env.SITE_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large" },
};

// Framer ships "width=device-width" with no initial-scale; Next adds initial-scale=1 unless it is unset.
export const viewport: Viewport = { width: "device-width", initialScale: undefined };

const PROD = process.env.SITE_NOINDEX !== "1";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <JsonLd data={siteSchema} />
        {PROD && (
          <>
            {/* Same tags the Framer site carried: GA4, AdSense, Cloudflare Web Analytics. */}
            {/* gtag.js is served from our own domain by Google tag gateway (src/proxy.ts). */}
            <Script src="/metrics?id=G-7RFLG1JT42" strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-7RFLG1JT42');`}</Script>
            <Script src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2504205396698437" crossOrigin="anonymous" strategy="afterInteractive" />
            <Script src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "65c1b8d33c464887a3a183bf4fd03813"}' strategy="afterInteractive" />
            {/* Microsoft Clarity and PostHog: src/lib/measurement.ts (production host only, after load). */}
            {CLARITY_LOADER && <Script id="clarity" strategy="afterInteractive">{CLARITY_LOADER}</Script>}
            <PostHogLoader />
            <OutboundClicks />
          </>
        )}
      </body>
    </html>
  );
}
