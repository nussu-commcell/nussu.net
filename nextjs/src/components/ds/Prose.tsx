import type { ReactNode } from "react";
import { Appear } from "./Appear";
import styles from "./Prose.module.css";

/**
 * Rich text for long copy, in the site's body styles (Manrope 20px / 180% on desktop, 16px on phones).
 * Pass plain elements: h2 (48px statement size), h3 (28px), h4 (bold body size), p, ul, ol, a, strong, blockquote, table, hr.
 * It is capped at 900px (the Work template's text box). Put one h1 only in PageIntro.
 * `appear={false}` skips the scroll-in fade (use it for very tall blocks).
 */
export function Prose({ children, appear = true }: { children: ReactNode; appear?: boolean }) {
  return appear ? (
    <Appear className={styles.prose} data-section="Prose">
      {children}
    </Appear>
  ) : (
    <div className={styles.prose} data-section="Prose">
      {children}
    </div>
  );
}
