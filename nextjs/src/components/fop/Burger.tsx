"use client";

import { useState } from "react";
import { motion, MotionConfig } from "motion/react";

const BLUE = "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))";
const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))";
/** Framer's variant transition for "Menu Burger 2 FOP" (colour and layout both use it). */
const SPRING = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: "spring" } as const;

/**
 * "Menu Burger 2 FOP", Burger variant. Framer animates the hover variant with layout animations
 * (position and width of the lines, 1px of height) plus the colour change, all on a spring of
 * stiffness 500 / damping 60. The end geometry comes from the `.hover` CSS rules; motion's `layout`
 * animates between the two.
 */
export function Burger({ onToggle }: { open: boolean; onToggle: () => void }) {
  const [hover, setHover] = useState(false);
  const color = hover ? GREY : BLUE;
  const bar = (cls: string, name: string) => (
    <motion.div
      className={cls}
      data-framer-name={name}
      layout
      layoutDependency={hover}
      initial={false}
      animate={{ backgroundColor: color }}
      style={{ borderRadius: 10 }}
    />
  );
  return (
    <MotionConfig transition={SPRING}>
      <motion.div
        className={`framer-kdb62 framer-1vmpaik framer-v-1vmpaik${hover ? " hover" : ""}`}
        data-framer-name="Burger"
        layout
        layoutDependency={hover}
        style={{ height: "100%", width: "100%" }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <motion.div
          className="framer-1xc0v6l"
          data-framer-name="Icon"
          data-highlight="true"
          tabIndex={0}
          role="button"
          aria-label="Menu"
          layout
          layoutDependency={hover}
          style={{ rotateY: 180 }}
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onToggle();
          }}
        >
          {bar("framer-13ip5pr", "Bottom")}
          {bar("framer-1mlescg", "Middle")}
          {bar("framer-e95bio", "Top")}
        </motion.div>
      </motion.div>
    </MotionConfig>
  );
}
