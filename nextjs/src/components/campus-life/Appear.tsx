"use client";
import { motion, type MotionStyle, type Transition } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Framer's tween: 1s, ease [0.4,0,0,1]. */
export const APPEAR_TWEEN: Transition = { delay: 0, duration: 1, ease: [0.4, 0, 0, 1], type: "tween" };
/** Framer's soft spring used for grouped blocks. */
export const APPEAR_SPRING: Transition = { damping: 40, delay: 0, mass: 1, stiffness: 200, type: "spring" };

/**
 * Framer "appear" effect: starts at opacity 0 and `y` px down, animates in once when the element enters
 * the viewport (`threshold` = share of the element that must be visible; for elements taller than the
 * viewport, half a viewport of overlap counts). Ported from the Framer page source.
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
          const half = (window.innerHeight * 0.5) / Math.max(1, e.boundingClientRect.height);
          if (e.isIntersecting && e.intersectionRatio >= Math.min(threshold, half) - 0.0001) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: threshold === 0 ? 0 : [0, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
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
