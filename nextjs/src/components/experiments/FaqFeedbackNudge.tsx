"use client";

import { useEffect, useRef, useState } from "react";
import { FEEDBACK_URL } from "@/components/shell/data";
import { FAQ_FEEDBACK_FLAG, isFaqFeedbackVariant } from "@/lib/experiments/faqFeedbackNudge";
import { useExperiment } from "@/lib/experiments/client";
import s from "./FaqFeedbackNudge.module.css";

/**
 * The /faq feedback line. See lib/experiments/faqFeedbackNudge.ts for the test. The wrapper has no height and is
 * rendered in both arms: it marks the spot for the exposure, and the line sits in the gap above the footer.
 */
export function FaqFeedbackNudge() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const variant = useExperiment(FAQ_FEEDBACK_FLAG, isFaqFeedbackVariant, seen);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setSeen(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={s.spot}>
      {variant === "nudge" && (
        <p className={s.line} data-section="Feedback nudge">
          Not answered here? Tell NUSSU through the{" "}
          <a href={FEEDBACK_URL} target="_blank" rel="noopener">
            feedback form
          </a>
          .
        </p>
      )}
    </div>
  );
}
