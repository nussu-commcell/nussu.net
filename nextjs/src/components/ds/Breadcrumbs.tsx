import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./Breadcrumbs.module.css";

export type Crumb = { label: string; href?: string };

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)";
const INK = "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, #111)";

/**
 * Small breadcrumb trail ("Home / Campus Life / Clubs"). Items with an `href` are links, the last one is the
 * current page (ink, `aria-current="page"`). The separator is a 10px grey rule, in line with the site's thin
 * lines. Pair with `breadcrumbSchema()` from ./JsonLd for the BreadcrumbList markup.
 */
// Edward, 4 Dec 2026: no visible breadcrumbs on the site. The component renders nothing; pages keep the
// BreadcrumbList JSON-LD from breadcrumbSchema() for search engines. Set SHOW to true to bring them back.
const SHOW = false;

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (!SHOW) return null;
  return (
    <nav className={styles.nav} aria-label="Breadcrumb" data-section="Breadcrumbs">
      <ol className={styles.list}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          const style = { "--framer-text-color": last ? INK : GREY } as CSSProperties;
          return (
            <li className={styles.item} key={`${c.label}-${i}`}>
              {i > 0 && <span className={styles.sep} aria-hidden />}
              {c.href && !last ? (
                <Link className={`p-u1f85d ${styles.link}`} style={style} href={c.href}>
                  {c.label}
                </Link>
              ) : (
                <span className="p-u1f85d" style={style} aria-current={last ? "page" : undefined}>
                  {c.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
