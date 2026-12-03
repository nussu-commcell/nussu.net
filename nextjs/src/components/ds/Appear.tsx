"use client";

import { MotionConfig, motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { APPEAR_EFFECTS, type AppearEffect } from "./motion";

/**
 * The site's scroll-in "appear" effect for new pages. Starts transparent (and `y` px low for "up", "group" and
 * "info"), then animates once the first time enough of the block is in the viewport. Values come from
 * `motion.ts`; the default `up` is exactly shell/Reveal (tween 1s, ease [0.4, 0, 0, 1], perspective 1200).
 * With "reduce motion" on, motion drops the movement and keeps the fade.
 */
export function Appear({
  children,
  className,
  style,
  effect = "up",
  as = "div",
  id,
  "data-section": dataSection,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  effect?: AppearEffect;
  as?: "div" | "li" | "section" | "article";
  id?: string;
  "data-section"?: string;
}) {
  const e = APPEAR_EFFECTS[effect];
  const Tag = motion[as] as typeof motion.div;
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        id={id}
        className={className}
        data-section={dataSection}
        style={{ transformPerspective: 1200, ...style }}
        initial={{ opacity: 0, y: e.y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: e.amount }}
        transition={e.transition}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}
