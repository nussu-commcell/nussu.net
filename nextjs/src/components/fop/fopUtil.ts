import type { CSSProperties } from "react";

/** Style objects that carry Framer's `--framer-*` custom properties. */
export const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Appear effect on cards and headings: fade up 15px once half in view (Framer: spring 70/210, delay 0.4). */
export const APPEAR_SPRING = { type: "spring", damping: 70, stiffness: 210, mass: 1, delay: 0.4 } as const;
const HOVER_SPRING = { type: "spring", bounce: 0.25, duration: 0.45 } as const;
export const HOVER_99 = { scale: 0.99, transition: HOVER_SPRING } as const;
export const HOVER_98 = { scale: 0.98, transition: HOVER_SPRING } as const;
export const MENU_HOVER = { x: 5, transition: HOVER_SPRING } as const;
