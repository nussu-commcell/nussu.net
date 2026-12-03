"use client";

import { motion } from "motion/react";
import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Framer's scroll-in ("appear on enter") effect: fades from opacity 0 and 40px below to rest, once, as soon as
 * the element touches the viewport. kind "k" has perspective 1200 and the ease [0.4,0,0,1]; kind "y" has the
 * ease [0.44,0,0.56,1]. Both last 1s. `centerX` keeps a translateX(-50%) (Framer's transform template for
 * elements centred with left: 50%).
 */
const EASE = { k: [0.4, 0, 0, 1], y: [0.44, 0, 0.56, 1] } as const;
/** Framer's "appear" effect (kind "a", plays on load, not on scroll): from opacity 0.001 and 80px below, perspective 1200, spring 150/40. */
const APPEAR = { type: "spring", stiffness: 150, damping: 40, mass: 1, delay: 0 } as const;

type Props = {
  as?: "div" | "nav" | "a" | "section" | "ul";
  kind: "k" | "y" | "a";
  centerX?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
};

export function Reveal({ as = "div", kind, centerX, style, children, ...rest }: Props) {
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      {...rest}
      style={{ ...(kind !== "y" ? { transformPerspective: 1200 } : null), ...style }}
      initial={kind === "a" ? { opacity: 0.001, y: 80 } : { opacity: 0, y: 40 }}
      {...(kind === "a"
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0 } })}
      transition={kind === "a" ? APPEAR : { duration: 1, ease: EASE[kind], delay: 0 }}
      transformTemplate={centerX ? (_: unknown, generated: string) => `translateX(-50%) ${generated}` : undefined}
    >
      {children}
    </Tag>
  );
}
