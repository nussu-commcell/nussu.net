import Link from "next/link";
import type { CSSProperties, MouseEventHandler } from "react";
import styles from "./UnderlineLink.module.css";

/** Framer "Navigation Link": 22px label (16px on phones) with an underline. External links open in a new tab. */
export function UnderlineLink({
  href,
  children,
  external = true,
  onClick,
}: {
  href: string;
  children: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const body = (
    <>
      <div className={styles.label}>
        <p
          className="p-10y4s5p"
          style={{ "--framer-text-color": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)" } as CSSProperties}
        >
          {children}
        </p>
      </div>
      <div className={styles.underline} data-section="Underline" />
    </>
  );
  return external ? (
    <a className={styles.link} data-section="Navigation Link" href={href} target="_blank" rel="noopener" onClick={onClick}>
      {body}
    </a>
  ) : (
    <Link className={styles.link} data-section="Navigation Link" href={href} onClick={onClick}>
      {body}
    </Link>
  );
}
