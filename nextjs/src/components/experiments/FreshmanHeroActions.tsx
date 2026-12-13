"use client";

import { Button } from "@/components/ds";
import { FRESHMAN_CTA_FLAG, isFreshmanCtaVariant } from "@/lib/experiments/freshmanCtaOrder";
import { useExperiment } from "@/lib/experiments/client";

/** The two /freshman hero buttons. See lib/experiments/freshmanCtaOrder.ts for the test. */
export function FreshmanHeroActions({ orientationHref, telegramHref }: { orientationHref: string; telegramHref: string }) {
  const variant = useExperiment(FRESHMAN_CTA_FLAG, isFreshmanCtaVariant);
  if (variant === "telegram") {
    return (
      <>
        <Button href={telegramHref}>Telegram channel</Button>
        <Button href={orientationHref} variant="outline">
          NUS orientation site
        </Button>
      </>
    );
  }
  return (
    <>
      <Button href={orientationHref}>NUS orientation site</Button>
      <Button href={telegramHref} variant="outline">
        Telegram channel
      </Button>
    </>
  );
}
