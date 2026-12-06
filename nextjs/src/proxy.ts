/* Google tag gateway for advertisers. gtag.js and the GA4 hits it sends go
   through nussu.net/metrics instead of googletagmanager.com, so ad blockers
   that stop Google's domains let them through. Google's recipe: forward
   /metrics/* untouched to <tag id>.fps.goog and pass the visitor's approximate
   location, which Google would otherwise read from Vercel's IP.
   The tag id here must be the one layout.tsx loads gtag.js with. */
import { NextResponse, type NextRequest } from "next/server";

export const config = { matcher: ["/metrics/:path*"] };

const TAG_GATEWAY = "https://g-7rflg1jt42.fps.goog";

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const headers = new Headers(req.headers);
  headers.delete("host");
  const country = req.headers.get("x-vercel-ip-country");
  const region = req.headers.get("x-vercel-ip-country-region");
  if (country) headers.set("X-Forwarded-CountryRegion", region ? `${country}-${region}` : country);
  const lat = req.headers.get("x-vercel-ip-latitude");
  const long = req.headers.get("x-vercel-ip-longitude");
  const city = req.headers.get("x-vercel-ip-city");
  if (lat && long) headers.set("X-Forwarded-Geolocation", `latlong=${lat},${long};city=${city ?? ""}`);
  /* Next.js strips the trailing slash before this runs, so the script is
     requested as /metrics?id=...; Google serves it only at /metrics/. */
  const path = pathname === "/metrics" ? "/metrics/" : pathname;
  return NextResponse.rewrite(new URL(path + search, TAG_GATEWAY), { request: { headers } });
}
