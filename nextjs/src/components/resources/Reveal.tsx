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
const SPRING_S = { type: "spring", stiffness: 150, damping: 40, mass: 1, delay: 0 } as const;
const SPRING_F = { type: "spring", stiffness: 210, damping: 70, mass: 1, delay: 0.4 } as const;
/** Framer's "appear" effect (kind "a", plays on load, not on scroll): from opacity 0.001 and 80px below, perspective 1200, spring 150/40. */
const APPEAR = { type: "spring", stiffness: 150, damping: 40, mass: 1, delay: 0 } as const;

const X_EASE = [0.44, 0, 0.56, 1] as const;
const spring = (delay: number) => ({ type: "spring", bounce: 0.25, duration: 0.45, delay }) as const;
const tween = (duration: number) => ({ type: "tween", duration, ease: X_EASE, delay: 0 }) as const;
/** Framer's whileHover targets (Q/Un: scale 1.1 spring, Un carries the 0.5s delay of its appear effect). */
const HOVER = {
  Q: { opacity: 1, scale: 1.1, transition: spring(0) },
  Un: { opacity: 1, scale: 1.1, transition: spring(0.5) },
  Yn: { opacity: 1, rotate: 1, scale: 1.04, transition: tween(0.3) },
  Zn: { opacity: 1, rotate: 1, scale: 1.04, transition: tween(0.45) },
  Sn: { opacity: 1, scale: 1.02, transition: tween(0.2) },
  er: { opacity: 1, scale: 1.04, transition: tween(0.45) },
} as const;
type HoverKey = keyof typeof HOVER;
/** Per-layer appear delay (the Y group of staggered logos) and hover target, by Framer class id. */
const FX: Record<string, { delay?: number; hover?: HoverKey; ease?: "k" }> = {
  "1o3ttjy": { hover: "Q" }, "19axzfm": { delay: 0.1, hover: "Q" }, "1aydxw5": { delay: 0.2, hover: "Q" },
  "13fjnve": { delay: 0.3, hover: "Q" }, "17n2o3c": { delay: 0.4, hover: "Un" }, "1hcl950": { delay: 0.5, hover: "Un" },
  "17f1rzd": { delay: 0.6, hover: "Q" },
  "1l7wzw2": { hover: "Q" }, "1m3fynn": { delay: 0.1, hover: "Q" }, jssi1k: { delay: 0.2, hover: "Q" },
  "1ch2rep": { delay: 0.5, hover: "Un" }, d2pfrf: { delay: 0.4, hover: "Q" }, stn0dq: { delay: 0.3, hover: "Q" },
  "17dxxoi": { hover: "Yn" }, ll3je8: { hover: "Yn" }, m6zxo: { hover: "Yn" },
  ss2rg1: { hover: "Zn" }, yd7o4a: { hover: "Zn" }, "9ttkj7": { hover: "Zn" },
  "1zcm98": { hover: "Sn", ease: "k" }, "1vetpme": { hover: "Sn" }, uxo2o4: { hover: "Sn" },
  "7ld44f": { hover: "Sn" }, flvo21: { hover: "Sn" }, "1eceyfs": { hover: "Sn" },
  "16y2xj": { hover: "er" }, e6dh2j: { hover: "er" }, "18ibm42": { hover: "er" },
  d0hxv: { hover: "er" }, "1lm2u1e": { hover: "er" }, oex2xs: { hover: "er" },
};

type Props = {
  /** Framer class id of the layer (looks up its appear delay and hover effect). */
  fx?: string;
  as?: "div" | "nav" | "a" | "section" | "ul";
  /** k, y: 1s tween on enter; a: spring on load; s: spring 150/40 from 80px on 50% in view (Freshman schedule); f: spring 210/70, 0.4s delay, from 15px on 50% in view (Freshman FAQ). */
  kind: "k" | "y" | "a" | "s" | "f";
  centerX?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
};

export function Reveal({ as = "div", kind, centerX, style, children, fx, ...rest }: Props) {
  const cfg = (fx && FX[fx]) || {};
  const ease = EASE[cfg.ease ?? (kind === "y" ? "y" : "k")];
  const spr = kind === "s" ? SPRING_S : kind === "f" ? SPRING_F : kind === "a" ? APPEAR : null;
  /* The appear transition lives inside the target, as in Framer: with no element-level transition, the way back from
     a hover uses motion's default springs (fast, slightly underdamped), exactly like the live page. */
  const appear = spr ?? { duration: 1, ease, delay: cfg.delay ?? 0 };
  const Tag = motion[as] as ElementType;
  return (
    <Tag
      {...rest}
      style={{ ...(kind !== "y" && kind !== "f" ? { transformPerspective: 1200 } : null), ...style }}
      initial={kind === "a" ? { opacity: 0.001, y: 80 } : kind === "s" ? { opacity: 0, y: 80 } : kind === "f" ? { opacity: 0, y: 15 } : { opacity: 0, y: 40 }}
      {...(kind === "a"
        ? { animate: { opacity: 1, y: 0, transition: appear } }
        : { whileInView: { opacity: 1, y: 0, transition: appear }, viewport: { once: true, amount: kind === "s" || kind === "f" ? 0.5 : 0 } })}
      {...(cfg.hover ? { whileHover: HOVER[cfg.hover] } : null)}
      transformTemplate={centerX ? (_: unknown, generated: string) => `translateX(-50%) ${generated}` : undefined}
    >
      {children}
    </Tag>
  );
}
