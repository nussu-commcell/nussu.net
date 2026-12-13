"use client";

import { useEffect } from "react";
import { MEASURED_HOSTS, POSTHOG_HOST, POSTHOG_TOKEN } from "@/lib/measurement";
import { POSTHOG_READY_EVENT } from "@/lib/experiments/client";

/**
 * Loads PostHog after the page load event, on the production host only. Pageviews and leaves are captured
 * automatically (App Router navigations included); inputs are masked in replays and network bodies and headers
 * are never recorded. Once loaded, posthog-js is published as `window.posthog` for the outbound-click listener and
 * the A/B tests.
 */
export function PostHogLoader() {
  useEffect(() => {
    if (!POSTHOG_TOKEN || !MEASURED_HOSTS.includes(window.location.hostname)) return;
    const start = () => {
      import("posthog-js").then(({ default: posthog }) => {
        if (posthog.__loaded) return;
        posthog.init(POSTHOG_TOKEN, {
          api_host: POSTHOG_HOST,
          ui_host: "https://us.posthog.com",
          defaults: "2025-05-24",
          person_profiles: "identified_only",
          capture_exceptions: true,
          session_recording: { maskAllInputs: true, recordBody: false, recordHeaders: false },
        });
        // Published for the outbound-click listener and the A/B tests (src/lib/experiments/client.ts).
        window.posthog = posthog;
        window.dispatchEvent(new Event(POSTHOG_READY_EVENT));
      });
    };
    if (document.readyState === "complete") setTimeout(start, 0);
    else window.addEventListener("load", () => setTimeout(start, 0), { once: true });
  }, []);
  return null;
}
