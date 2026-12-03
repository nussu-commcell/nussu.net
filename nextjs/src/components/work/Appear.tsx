"use client";
import { motion, type Transition } from "motion/react";

/**
 * Framer's scroll-in "appear" effect (__framer__enter / __framer__animate, animateOnce):
 * starts at opacity 0 and y offset, animates once when `threshold` of the element is in view.
 * `perspective` reproduces `transformPerspective: 1200` on the blog template.
 */
export function Appear({
  className,
  section,
  y,
  transition,
  threshold = 0,
  perspective,
  initialOpacity = 0,
  children,
}: {
  className?: string;
  section?: string;
  y: number;
  transition: Transition;
  threshold?: number;
  perspective?: number;
  initialOpacity?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      data-section={section}
      initial={{ opacity: initialOpacity, y, ...(perspective ? { transformPerspective: perspective } : null) }}
      whileInView={{ opacity: 1, y: 0, transition }}
      viewport={{ once: true, amount: threshold || "some" }}
    >
      {children}
    </motion.div>
  );
}

/** Work template: spring {damping 40, stiffness 400, delay .2}, y 20. */
export const workSpring: Transition = { type: "spring", damping: 40, stiffness: 400, mass: 1, delay: 0.2 };
/** Blog template: tween 1s ease [.4,0,0,1], y 40. */
export const blogTween: Transition = { type: "tween", duration: 1, delay: 0, ease: [0.4, 0, 0, 1] };
