import type { CSSProperties, ReactNode } from "react";
import { Appear } from "./Appear";
import styles from "./PageIntro.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";
const centre = { "--framer-text-alignment": "center" } as CSSProperties;
const centreGrey = { "--framer-text-alignment": "center", "--framer-text-color": GREY } as CSSProperties;

/**
 * Page intro, same as the existing intros.
 * - variant "hero" (default): full-height, eyebrow (p-1jkodg8), title in Frutiger Bold (p-1qmdvxg, 117px / 115px /
 *   48px), grey lead (p-10y4s5p, max 550px), scroll cue.
 * - variant "article": Blog style intro. 64px / 51px / 36px Manrope title (p-1ny00ft), no scroll cue, the next
 *   section follows after 80px. Use it for long guides where a full screen of title is too much.
 * Props: `eyebrow` small line above the title (plain words, e.g. "Guide"; existing pages show the Since line),
 * `title` the one <h1>, `lead` grey sentence (max about 2 lines), `badge` orange chip (article only),
 * `breadcrumbs` a <Breadcrumbs/> placed under the navigation, `actions` buttons under the lead,
 * `scroll` show the cue (hero only, default true).
 */
export function PageIntro({
  eyebrow,
  title,
  lead,
  variant = "hero",
  scroll = true,
  badge,
  breadcrumbs,
  actions,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  variant?: "hero" | "article";
  scroll?: boolean;
  badge?: string;
  breadcrumbs?: ReactNode;
  actions?: ReactNode;
}) {
  const article = variant === "article";
  return (
    <header className={`${styles.intro} ${article ? styles.article : ""}`} data-section="Intro">
      {breadcrumbs && <div className={styles.crumbs}>{breadcrumbs}</div>}
      <Appear className={styles.mainText} data-section="Main Text">
        {eyebrow && (
          <div className={styles.topText} data-section="Top Text">
            <div className={styles.eyebrow}>
              <p className="p-1jkodg8" style={centre}>
                {eyebrow}
              </p>
            </div>
          </div>
        )}
        <div className={styles.middleText} data-section="Middle Text">
          <div className={styles.title}>
            <h1 className={article ? "p-1ny00ft" : "p-1qmdvxg"} style={centre}>
              {title}
            </h1>
          </div>
        </div>
        {(lead || badge || actions) && (
          <div className={styles.bottomText} data-section="Bottom Text">
            {lead && (
              <div className={styles.lead}>
                <p className="p-10y4s5p" style={centreGrey}>
                  {lead}
                </p>
              </div>
            )}
            {badge && (
              <div className={styles.badge}>
                <p className="p-1jkodg8" style={{ "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, #111)" } as CSSProperties}>
                  {badge}
                </p>
              </div>
            )}
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
        )}
      </Appear>
      {!article && scroll && (
        <Appear className={styles.scrollDown} data-section="Scroll Down">
          <div className={styles.scrollInner}>
            <div className={styles.track} aria-hidden>
              <div className={styles.line} />
              <div className={styles.bar} />
            </div>
            <p className={styles.scrollLabel} aria-hidden>
              SCROLL
            </p>
          </div>
        </Appear>
      )}
    </header>
  );
}
