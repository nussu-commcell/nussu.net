"use client";

import { useEffect } from "react";
import { MEASURED_HOSTS, POSTHOG_HOST, POSTHOG_TOKEN } from "@/lib/measurement";

/**
 * Loads PostHog after the page load event, on the production host only. Pageviews and leaves are captured
 * automatically (App Router navigations included); inputs are masked in replays and network bodies and headers
 * are never recorded.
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
      });
    };
    if (document.readyState === "complete") setTimeout(start, 0);
    else window.addEventListener("load", () => setTimeout(start, 0), { once: true });
  }, []);
  return null;
}
