"use client";
import { motion } from "motion/react";
import styles from "./Yih.module.css";

/** Orange location tag: slides up from 80px on load with Framer's soft spring. */
export function Location({ children }: { children: string }) {
  return (
    <motion.div
      className={styles.location}
      style={{ transformPerspective: 1200 }}
      initial={{ opacity: 0.001, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ damping: 40, delay: 0, mass: 1, stiffness: 150, type: "spring" }}
    >
      <h4 className="p-8hex9p" style={{ ["--framer-text-color" as string]: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))" }}>
        {children}
      </h4>
    </motion.div>
  );
}
