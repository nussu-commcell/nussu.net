import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

function ArrowRight() {
  return (
    <svg className={styles.icon} viewBox="0 0 256 256" focusable="false" aria-hidden fill="currentColor">
      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
    </svg>
  );
}

/**
 * Pill button, the Linktree pill of the Navigation as a component.
 * Internal hrefs use next/link; "http", "mailto" and "tel" links are plain anchors (http opens a new tab).
 * `arrow` adds the right arrow icon. "dark" and "outlineDark" are for the orange CtaBanner: a white pill with orange text and a white outline (never ink on orange).
 */
export function Button({
  href,
  children,
  variant = "solid",
  arrow = false,
  rel,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light" | "outlineLight" | "dark" | "outlineDark";
  arrow?: boolean;
  /** Replaces the default rel="noopener" on http links, e.g. "nofollow noopener noreferrer" for third-party sign-ups. */
  rel?: string;
}) {
  const cls = `${styles.button} ${styles[variant]}`;
  const body = (
    <>
      {children}
      {arrow && <ArrowRight />}
    </>
  );
  if (/^https?:\/\//.test(href)) {
    return (
      <a className={cls} href={href} target="_blank" rel={rel ?? "noopener"}>
        {body}
      </a>
    );
  }
  if (/^(mailto|tel):/.test(href)) {
    return (
      <a className={cls} href={href}>
        {body}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {body}
    </Link>
  );
}
