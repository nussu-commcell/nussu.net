"use client";
import { motion, type MotionStyle, type Transition } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Framer's tween: 1s, ease [0.4,0,0,1]. */
export const APPEAR_TWEEN: Transition = { delay: 0, duration: 1, ease: [0.4, 0, 0, 1], type: "tween" };
/** Framer's soft spring used for grouped blocks. */
export const APPEAR_SPRING: Transition = { damping: 40, delay: 0, mass: 1, stiffness: 200, type: "spring" };

/** Framer samples visibility at 0, 0.01 ... 0.99 (qx in framer.js). */
const FRAMER_THRESHOLDS = Array.from({ length: 100 }, (_, i) => i * 0.01);

/**
 * Framer "appear" effect (styleAppearEffect, animateOnce): starts at opacity 0 and `y` px down and animates in
 * once. Framer's trigger (framer.js Cs/Ss): the element is in view when it intersects the viewport and
 * intersectionHeight / min(elementHeight, viewportHeight) >= threshold (a zero-height element counts as soon as it
 * intersects).
 */
export function Appear({
  children, className, style, y = 40, perspective = true, threshold = 0, transition = APPEAR_TWEEN,
  dataSection, transformTemplate, as = "div",
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
  perspective?: boolean;
  threshold?: number;
  transition?: Transition;
  dataSection?: string;
  transformTemplate?: (t: unknown, generated: string) => string;
  as?: "div" | "h4";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const h = e.boundingClientRect.height;
          const inView = h === 0 ? e.isIntersecting : e.isIntersecting && e.intersectionRect.height / Math.min(h, window.innerHeight) >= threshold;
          if (inView) {
            setShown(true);
            io.disconnect();
            return;
          }
        }
      },
      { threshold: FRAMER_THRESHOLDS, rootMargin: "0px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown, threshold]);

  const Tag = motion[as] as typeof motion.div;
  const base: MotionStyle = perspective ? { transformPerspective: 1200 } : {};
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      data-section={dataSection}
      style={{ ...base, ...style } as MotionStyle}
      transformTemplate={transformTemplate}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={transition}
    >
      {children}
    </Tag>
  );
}
