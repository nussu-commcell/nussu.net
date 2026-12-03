"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";

/** The orange tick of the "Scroll" indicator: Framer's loop effect, y 0 to 20 and back, 1s linear, forever. */
export function LoopBar({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ y: 0 }}
      animate={{ y: 20 }}
      transition={{ duration: 1, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
    />
  );
}
