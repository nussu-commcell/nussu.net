/**
 * A/B test `freshman-cta-order` on the /freshman hero (PostHog flag `freshman-cta-order`, started 2026-12).
 *
 * Question: do more freshmen join the NUSSU FOP Telegram channel if it is the main hero button, instead of the
 * link out to the NUS orientation site?
 *
 *   control   "NUS orientation site" solid first, "Telegram channel" outline second (today's page).
 *   telegram  "Telegram channel" solid first, "NUS orientation site" outline second. Same size, same copy.
 *
 * The buttons swap on the visitor's own screen with no size change, so nothing below them moves. Exposure is
 * recorded in both arms once flags are known, when the hero buttons are on screen (they render at the top).
 * Primary metric: `outbound_click` with destination t.me/nussufop on /freshman.
 */
export const FRESHMAN_CTA_FLAG = "freshman-cta-order";

export type FreshmanCtaVariant = "control" | "telegram";

export function isFreshmanCtaVariant(value: unknown): value is FreshmanCtaVariant {
  return value === "control" || value === "telegram";
}
