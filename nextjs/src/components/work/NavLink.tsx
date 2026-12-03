"use client";
import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import styles from "./Work.module.css";

/** Framer "Navigation Link": text with a 1px underline that fades out and collapses on hover. */
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [hover, setHover] = useState(false);
  return (
    <div className={styles.navLinkCell}>
      <Link href={href} className={styles.navLink} data-section="Navigation Link" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className={styles.navLinkText}>
          <p className="p-10y4s5p" style={{ ["--framer-text-color" as string]: "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)" }}>{children}</p>
        </div>
        <motion.div
          className={hover ? `${styles.underline} ${styles.underlineHover}` : styles.underline}
          data-section="Underline"
          initial={false}
          animate={{ opacity: hover ? 0 : 1 }}
          transition={{ type: "spring", damping: 60, stiffness: 500, mass: 1 }}
        />
      </Link>
    </div>
  );
}
