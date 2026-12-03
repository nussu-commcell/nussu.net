import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Appear } from "./Appear";
import styles from "./Cards.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";

/**
 * Grid for EntityCards: 2 to 4 columns on desktop, 2 on tablets, 1 on phones. Gaps 40px (24px tablet).
 * Cells appear one after the other as they enter the screen.
 */
export function CardGrid({ children, columns = 3 }: { children: ReactNode; columns?: 2 | 3 | 4 }) {
  const style = { "--cols": columns, "--cols-tablet": Math.min(columns, 2) } as CSSProperties;
  return (
    <div className={styles.grid} style={style}>
      {children}
    </div>
  );
}

export type CardImage = { src: string; alt: string; position?: string };

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" focusable="false" aria-hidden>
      <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
    </svg>
  );
}

/**
 * Card for a page, club, hall, event or guide. Image block with the Project Item hover, then title and short text
 * (always visible, so the card works on touch screens and for search engines).
 * - `href` internal path; the whole card is one link.
 * - `image`: `{ src, alt, position? }`, any file in /public/framer. Without it a blue tile shows `mark` (the short
 *   name, e.g. "BizCom"); fall back to the first letters of the title if `mark` is missing.
 * - `tag` small grey label above the title (e.g. "Constituent club"). `level` heading level, default 3.
 */
export function EntityCard({
  href,
  title,
  text,
  image,
  mark,
  tag,
  level = 3,
}: {
  href: string;
  title: string;
  text?: string;
  image?: CardImage;
  mark?: string;
  tag?: string;
  level?: 2 | 3 | 4;
}) {
  const Heading = `h${level}` as "h2" | "h3" | "h4";
  return (
    <Appear as="article" className={styles.cell} data-section="Entity Card">
      <Link href={href} className={styles.card}>
        <div className={styles.media}>
          <div className={styles.image}>
            {image ? (
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                style={image.position ? { objectPosition: image.position } : undefined}
              />
            ) : (
              <div className={styles.mark} aria-hidden>
                {mark ?? title.slice(0, 3)}
              </div>
            )}
            <div className={styles.shade} />
          </div>
          <div className={styles.arrow} aria-hidden>
            <div className={styles.arrowBox}>
              <div className={styles.arrowIcon}>
                <ArrowUpRight />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.caption}>
          {tag && (
            <p className={`p-u1f85d ${styles.tag}`} style={{ "--framer-text-color": GREY } as CSSProperties}>
              {tag}
            </p>
          )}
          <Heading className={styles.title}>{title}</Heading>
          {text && <p className={styles.text}>{text}</p>}
        </div>
      </Link>
    </Appear>
  );
}
