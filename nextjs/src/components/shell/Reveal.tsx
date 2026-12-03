"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Framer's default "appear" effect: starts transparent and 40px low (perspective 1200), then fades and
 * rises over 1s with ease [0.4, 0, 0, 1] the first time it enters the viewport.
 */
export function Reveal({
  children,
  className,
  "data-section": dataSection,
}: {
  children: ReactNode;
  className?: string;
  "data-section"?: string;
}) {
  return (
    <motion.div
      className={className}
      data-section={dataSection}
      style={{ transformPerspective: 1200 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 1, ease: [0.4, 0, 0, 1], delay: 0, type: "tween" }}
    >
      {children}
    </motion.div>
  );
}
