"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Framer's "appear" effects, ported from the page source (qa/framer-src):
//  up     fade in while sliding up 40px, tween 1s ease [0.4, 0, 0, 1], plays once as soon as it enters the viewport
//  spring fade in only, spring bounce 0.2 / 0.4s, plays once when half of it is visible
const EFFECTS = {
  up: { y: 40, amount: 0, transition: { type: "tween", duration: 1, ease: [0.4, 0, 0, 1] } },
  spring: { y: 0, amount: 0.5, transition: { type: "spring", bounce: 0.2, duration: 0.4 } },
} as const;

type Props = {
  effect?: keyof typeof EFFECTS;
  className?: string;
  /** Framer lays the element out with `translateX(-50%)` through its transform template. */
  centerX?: boolean;
  /** `data-section` for qa/compare.mjs */
  section?: string;
  id?: string;
  children?: ReactNode;
};

export function Appear({ effect = "up", className, centerX, section, id, children }: Props) {
  const e = EFFECTS[effect];
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  // Framer's rule: visible area / min(element height, viewport height) >= threshold, then it plays once.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([en]) => {
        const h = en.boundingClientRect.height;
        const ok = h === 0 ? en.isIntersecting : en.isIntersecting && en.intersectionRect.height / Math.min(h, window.innerHeight) >= e.amount;
        if (ok) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [e.amount]);

  return (
    <motion.div
      ref={ref}
      id={id}
      className={className}
      data-section={section}
      initial={{ opacity: 0, y: e.y }}
      animate={shown ? { opacity: 1, y: 0, transition: e.transition } : undefined}
      style={{ transformPerspective: 1200 }}
      transformTemplate={centerX ? (_, t) => `translateX(-50%) ${t}` : undefined}
    >
      {children}
    </motion.div>
  );
}

/** "Scroll Down" bar: the orange block runs down the grey line and back (linear 1s, mirrored loop). */
export function ScrollBar({ className }: { className?: string }) {
  return (
    <motion.div
      className={className}
      animate={{ y: 20 }}
      transition={{ duration: 1, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
    />
  );
}
