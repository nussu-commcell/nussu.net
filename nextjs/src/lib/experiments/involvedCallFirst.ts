/**
 * A/B test `involved-call-first` on the /get-involved hero (PostHog flag `involved-call-first`, started 2026-12).
 *
 * Question: do more students open the live recruitment call if the hero leads with it, instead of the committees
 * page and the Student Life Fair?
 *
 *   control  "See the committees" solid first, "Student Life Fair" outline second (today's page).
 *   call     "Apply to Student Life Cell" solid first (links to @nusstudentlife, where the roles list and form are),
 *            "See the committees" outline second.
 *
 * The test ends by itself when the call closes (13 December 2026, 23:59 Singapore time): after that every visitor gets
 * control and no exposure is sent. Update CALL_CLOSES_AT and the copy if a new call replaces it. Exposure is recorded
 * in both arms once flags are known, when the hero buttons are on screen. Primary metric: `outbound_click` with
 * destination instagram.com/nusstudentlife on /get-involved (any section, so control's "Open now" card counts too).
 */
export const INVOLVED_CALL_FLAG = "involved-call-first";

export type InvolvedCallVariant = "control" | "call";

export function isInvolvedCallVariant(value: unknown): value is InvolvedCallVariant {
  return value === "control" || value === "call";
}

export const CALL_LABEL = "Apply to Student Life Cell";
export const CALL_HREF = "https://www.instagram.com/nusstudentlife/";
/** 13 December 2026, 23:59 in Singapore (UTC+8). */
export const CALL_CLOSES_AT = Date.UTC(2026, 11, 13, 15, 59, 59);

export function callIsOpen(now: number = Date.now()): boolean {
  return now <= CALL_CLOSES_AT;
}
