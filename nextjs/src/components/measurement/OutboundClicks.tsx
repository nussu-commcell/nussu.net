"use client";

import { useEffect } from "react";

/**
 * Sends one PostHog `outbound_click` for every click on a link that leaves nussu.net (Button, Channels, cards,
 * footer, plain links: they all render an <a href="https://...">). One listener on the document, so a new external
 * link is measured with no extra code. Properties:
 *   destination  host and path of the link, no scheme, no "www.", no query (e.g. "t.me/nussufop")
 *   label        the link's text, trimmed to 80 characters
 *   page         the page the click happened on (path)
 *   section      the nearest section the link sits in ("Hero", a block title, "Feedback nudge")
 * Does nothing until posthog-js has loaded (production host only, see PostHogLoader), so previews send nothing.
 */
export function OutboundClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const ph = window.posthog;
      if (!ph || !ph.__loaded) return;
      const a = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !/^https?:$/.test(a.protocol) || a.host === window.location.host) return;
      const label = (a.getAttribute("aria-label") || a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
      ph.capture("outbound_click", {
        destination: (a.host.replace(/^www\./, "") + a.pathname).replace(/\/$/, ""),
        label,
        page: window.location.pathname,
        section: a.closest<HTMLElement>("[data-section]")?.dataset.section ?? null,
      });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);
  return null;
}
