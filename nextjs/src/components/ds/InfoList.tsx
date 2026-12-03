import type { CSSProperties, ReactNode } from "react";
import { Appear } from "./Appear";
import styles from "./InfoList.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";

export type InfoItem = { label: string; value: ReactNode };

/**
 * Label and value columns, as the "Info Holder" on the Work pages ("Industry", "Client", "Service", "Date").
 * Up to 4 columns per row on tablet and desktop (more items wrap to a new row), 2 on phones.
 * Rendered as a description list (dl, dt, dd), so label and value stay paired for readers and search engines.
 * Values can contain links. Appears with the Work page spring (rise 20px, half visible).
 */
export function InfoList({ items, columns }: { items: InfoItem[]; columns?: 2 | 3 | 4 }) {
  const cols = columns ?? Math.min(items.length, 4);
  return (
    <Appear effect="info" style={{ width: "100%" }} data-section="Info Holder">
      <dl className={styles.list} style={{ "--cols": cols } as CSSProperties}>
        {items.map((it) => (
          <div className={styles.item} key={it.label}>
            <dt className={`p-j721g8 ${styles.label}`} style={{ "--framer-text-color": GREY } as CSSProperties}>
              {it.label}
            </dt>
            <dd className={`p-j721g8 ${styles.value}`}>{it.value}</dd>
          </div>
        ))}
      </dl>
    </Appear>
  );
}
