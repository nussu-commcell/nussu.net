"use client";

import { useState } from "react";
import styles from "./Burger.module.css";

/** The Framer "Menu Burger". Closed: Top / Middle / Bottom bars. Open: the Middle bar goes and the others cross. */
export function Burger({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className={[styles.burger, hover && styles.hover, open && styles.open].filter(Boolean).join(" ")}
      data-section={open ? "Close" : "Burger"}
      onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <button
        type="button"
        className={styles.icon}
        data-section="Icon"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={onToggle}
      >
        <div className={`${styles.bar} ${styles.bottom}`} data-section="Bottom" />
        {!open && <div className={`${styles.bar} ${styles.middle}`} data-section="Middle" />}
        <div className={`${styles.bar} ${styles.top}`} data-section="Top" />
      </button>
    </div>
  );
}
