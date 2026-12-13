/**
 * A/B test `faq-feedback-nudge` at the end of /faq (PostHog flag `faq-feedback-nudge`, started 2026-12).
 *
 * Question: do more FAQ readers send feedback to NUSSU if the page ends with a line that points to the form when
 * their question is not answered?
 *
 *   control  the page as it is.
 *   nudge    one line after the topic grid: "Not answered here? Tell NUSSU through the feedback form." with the
 *            feedback form linked.
 *
 * The line sits in the empty space above the footer band (absolutely placed in a zero-height wrapper), so the page is
 * the same height in both arms and nothing moves. Exposure is recorded in both arms the first time that spot scrolls
 * into view. Primary metric: `outbound_click` with destination forms.office.com, section "Feedback nudge".
 */
export const FAQ_FEEDBACK_FLAG = "faq-feedback-nudge";

export type FaqFeedbackVariant = "control" | "nudge";

export function isFaqFeedbackVariant(value: unknown): value is FaqFeedbackVariant {
  return value === "control" || value === "nudge";
}
