"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

/**
 * Framer "appear" effect used on this page: opacity 0 -> 1 and y 40 -> 0 (perspective 1200),
 * tween 1s ease [0.4, 0, 0, 1], once, as soon as the element enters the viewport (threshold 0).
 */
export function Reveal({
  children,
  className,
  style,
  perspective = true,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  perspective?: boolean;
}) {
  return (
    <motion.div
      className={className}
      style={{ ...(perspective ? { transformPerspective: 1200 } : null), ...style }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 1, ease: [0.4, 0, 0, 1], delay: 0 }}
    >
      {children}
    </motion.div>
  );
}
