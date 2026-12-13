"use client";

import { Button } from "@/components/ds";
import { CALL_HREF, CALL_LABEL, INVOLVED_CALL_FLAG, callIsOpen, isInvolvedCallVariant } from "@/lib/experiments/involvedCallFirst";
import { useExperiment } from "@/lib/experiments/client";

/** The two /get-involved hero buttons. See lib/experiments/involvedCallFirst.ts for the test. */
export function InvolvedHeroActions() {
  const variant = useExperiment(INVOLVED_CALL_FLAG, isInvolvedCallVariant, true, callIsOpen());
  if (variant === "call") {
    return (
      <>
        <Button href={CALL_HREF} arrow>
          {CALL_LABEL}
        </Button>
        <Button href="/committees" variant="outline">
          See the committees
        </Button>
      </>
    );
  }
  return (
    <>
      <Button href="/committees" arrow>
        See the committees
      </Button>
      <Button href="/work/student-life-fair" variant="outline">
        Student Life Fair
      </Button>
    </>
  );
}
