import type { CSSProperties } from "react";
import { Appear } from "./Appear";
import { Button } from "./Button";
import { Section } from "./Section";
import styles from "./CtaBand.module.css";

const LIGHT = "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)";
const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";

export type CtaLink = { label: string; href: string };

/**
 * Closing call to action: dark panel with an eyebrow, a title (one sentence, preset p-1gat2ei, 48 / 38 / 28px),
 * an optional lead and one or two buttons. Wraps itself in a Section, so place it directly in the page.
 * The primary button is the light pill, the secondary one the light outline pill.
 */
export function CtaBand({
  eyebrow,
  title,
  text,
  primary,
  secondary,
  bottom = "default",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  primary: CtaLink;
  secondary?: CtaLink;
  bottom?: "default" | "none";
}) {
  return (
    <Section bottom={bottom} data-section="Cta Band">
      <Appear className={styles.band}>
        {eyebrow && (
          <p className={`p-1jkodg8 ${styles.eyebrow}`} style={{ "--framer-text-color": GREY } as CSSProperties}>
            {eyebrow}
          </p>
        )}
        <h2 className={`p-1gat2ei ${styles.title}`} style={{ "--framer-text-color": LIGHT } as CSSProperties}>
          {title}
        </h2>
        {text && (
          <p className={`p-10y4s5p ${styles.lead}`} style={{ "--framer-text-color": GREY } as CSSProperties}>
            {text}
          </p>
        )}
        <div className={styles.actions}>
          <Button href={primary.href} variant="light" arrow>
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="outlineLight">
              {secondary.label}
            </Button>
          )}
        </div>
      </Appear>
    </Section>
  );
}
