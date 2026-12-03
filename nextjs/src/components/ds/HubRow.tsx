import Link from "next/link";
import type { CSSProperties } from "react";
import { Appear } from "./Appear";
import { Section } from "./Section";
import type { RelatedLink } from "./RelatedLinks";
import styles from "./HubRow.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";

/**
 * Compact row of links to the main hubs (home page): one cell per hub with a 1px rule on top, the title in
 * p-4hdgv5 and a grey line under it. Same hover as RelatedLinks (title slides and turns orange). 4 columns on
 * desktop, 2 on tablets, 1 on phones.
 */
export function HubRow({
  links,
  title = "Explore",
  top = "default",
  bottom = "default",
}: {
  links: RelatedLink[];
  title?: string;
  top?: "default" | "none";
  bottom?: "default" | "none";
}) {
  return (
    <Section name={title} id="explore" top={top} bottom={bottom} gap={10}>
      <Appear effect="up" style={{ width: "100%" }} data-section="Hub Row">
        <ul className={styles.row}>
          {links.map((l) => (
            <li className={styles.cell} key={l.href}>
              <Link className={styles.link} href={l.href}>
                <span className={`p-4hdgv5 ${styles.title}`}>{l.label}</span>
                {l.text && (
                  <span className={`p-1jkodg8 ${styles.text}`} style={{ "--framer-text-color": GREY } as CSSProperties}>
                    {l.text}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </Appear>
    </Section>
  );
}
