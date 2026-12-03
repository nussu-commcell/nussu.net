import Link from "next/link";
import type { CSSProperties } from "react";
import { Appear } from "./Appear";
import { Section } from "./Section";
import styles from "./RelatedLinks.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";

export type RelatedLink = { label: string; href: string; text?: string };

function ArrowRight() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" focusable="false" aria-hidden>
      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
    </svg>
  );
}

/**
 * "Related guides" block: a Section Name and a list of internal links, one row per link (title in p-4hdgv5,
 * optional grey line of text). Gives every page its two or more internal links. Wraps itself in a Section.
 * `title` defaults to "Related guides".
 */
export function RelatedLinks({
  links,
  title = "Related guides",
  top = "default",
  bottom = "none",
}: {
  links: RelatedLink[];
  title?: string;
  top?: "default" | "none";
  bottom?: "default" | "none";
}) {
  return (
    <Section name={title} id="related" top={top} bottom={bottom} gap={10}>
      <Appear effect="up" style={{ width: "100%" }} data-section="Related Links">
        <ul className={styles.list}>
          {links.map((l) => (
            <li className={styles.item} key={l.href}>
              <Link className={styles.link} href={l.href}>
                <span className={styles.body}>
                  <span className={`p-4hdgv5 ${styles.title}`}>{l.label}</span>
                  {l.text && (
                    <span className={`p-1jkodg8 ${styles.text}`} style={{ "--framer-text-color": GREY } as CSSProperties}>
                      {l.text}
                    </span>
                  )}
                </span>
                <span className={styles.arrow} aria-hidden>
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Appear>
    </Section>
  );
}
