"use client";

/**
 * Shared plumbing for the A/B tests on nussu.net (freshmanCtaOrder, faqFeedbackNudge, involvedCallFirst).
 * One PostHog multivariate flag per test, 50/50, keys `control` and the named variant.
 *
 * posthog-js is loaded after the page load event, on nussu.net only (PostHogLoader), and then published as
 * `window.posthog`. Until then, and whenever flags are blocked, offline or the flag is off, a visitor has no
 * variant: they see today's page and stay out of the analysis.
 *
 *   useExperiment  the visitor's variant (null until known), and the exposure: a real `getFeatureFlag(flag)` call,
 *                  so posthog-js sends `$feature_flag_called` and its own `$experiment_exposure`. It fires once per
 *                  flag per page load, in both arms, once the visitor has seen the changed element (`seen`).
 *                  The flag is read with `send_event: false` first, so a read alone never counts.
 *
 * QA override: `?nu_exp=<flag>:<variant>` on any URL shows that variant for the rest of the tab's session (kept in
 * sessionStorage) and sends NO exposure, so looking at a variant never lands in the results. `?nu_exp=off` clears it.
 */
import { useEffect, useState } from "react";
import type { PostHog } from "posthog-js";

declare global {
  interface Window {
    posthog?: PostHog;
  }
}

const FORCE_PARAM = "nu_exp";
const FORCE_KEY = "nu_exp_force";
/** PostHogLoader dispatches this on `window` once posthog-js is initialised. */
export const POSTHOG_READY_EVENT = "nussu:posthog-ready";

function forcedVariants(): Record<string, string> {
  if (typeof window === "undefined") return {};
  let stored: Record<string, string> = {};
  try {
    stored = JSON.parse(window.sessionStorage.getItem(FORCE_KEY) || "{}") || {};
  } catch {
    stored = {};
  }
  try {
    const param = new URLSearchParams(window.location.search).get(FORCE_PARAM);
    if (param) {
      if (param === "off") stored = {};
      else {
        const [flag, variant] = param.split(":");
        if (flag && variant) stored = { ...stored, [flag]: variant };
      }
      window.sessionStorage.setItem(FORCE_KEY, JSON.stringify(stored));
    }
  } catch {
    /* storage blocked: the URL still works for this page */
  }
  return stored;
}

function forcedVariant<V extends string>(flag: string, isVariant: (v: unknown) => v is V): V | null {
  const value = forcedVariants()[flag];
  return isVariant(value) ? value : null;
}

/** The visitor's variant from the flags posthog-js already holds. Never sends an event, never throws. */
function readVariant<V extends string>(flag: string, isVariant: (v: unknown) => v is V): V | null {
  try {
    const ph = window.posthog;
    if (!ph || !ph.__loaded) return null;
    const value = ph.getFeatureFlag(flag, { send_event: false });
    return isVariant(value) ? value : null;
  } catch {
    return null;
  }
}

/** Runs `cb` whenever flags are (or become) available, including when posthog-js loads after this is called. */
function whenFlagsReady(cb: () => void): () => void {
  let off: (() => void) | undefined;
  const attach = () => {
    const ph = window.posthog;
    if (!ph || off) return;
    try {
      off = ph.onFeatureFlags(() => cb());
    } catch {
      /* measurement is best-effort */
    }
  };
  attach();
  window.addEventListener(POSTHOG_READY_EVENT, attach);
  return () => {
    window.removeEventListener(POSTHOG_READY_EVENT, attach);
    off?.();
  };
}

const exposed = new Set<string>();

/** Record the exposure by reading the flag for real. Once per flag per page load. Skipped under the QA override. */
function exposeVariant<V extends string>(flag: string, isVariant: (v: unknown) => v is V): void {
  if (exposed.has(flag)) return;
  if (forcedVariant(flag, isVariant)) return;
  exposed.add(flag);
  try {
    window.posthog?.getFeatureFlag(flag);
  } catch {
    /* measurement is best-effort */
  }
}

/**
 * The visitor's variant for `flag`, or null while it is unknown (SSR, posthog-js still loading, flags blocked, no
 * flag). Render control for null. `seen` says the changed element is on screen; the exposure fires the first time
 * it is true and a variant is known. `enabled: false` switches the test off (no variant, no exposure).
 */
export function useExperiment<V extends string>(flag: string, isVariant: (v: unknown) => v is V, seen = true, enabled = true): V | null {
  const [variant, setVariant] = useState<V | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const forced = forcedVariant(flag, isVariant);
    if (forced) {
      // Deferred a tick so state is not set synchronously inside the effect body.
      let live = true;
      queueMicrotask(() => {
        if (live) setVariant(forced);
      });
      return () => {
        live = false;
      };
    }
    return whenFlagsReady(() => setVariant(readVariant(flag, isVariant)));
  }, [flag, isVariant, enabled]);

  useEffect(() => {
    if (enabled && seen && variant) exposeVariant(flag, isVariant);
  }, [flag, isVariant, enabled, seen, variant]);

  return enabled ? variant : null;
}
