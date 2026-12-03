import type { Transition } from "motion/react";

/**
 * Motion values of the NUSSU site, collected from the Framer source and the existing ports
 * (shell/Reveal, campus-life/Appear, work/Appear, about/Appear, freshman/FaqItem, work/ProjectCard).
 * Every ds component takes its numbers from here. See docs/DESIGN-SYSTEM.md, "Motion".
 */

/** Framer's out ease for "appear" effects. */
export const EASE_OUT = [0.4, 0, 0, 1] as const;

/** Page load and scroll-in effect: fade and rise 40px over 1s. Used by nearly every block on the site. */
export const TWEEN: Transition = { type: "tween", duration: 1, delay: 0, ease: EASE_OUT };

/** Hover, press and accordion spring (stiffness 500, damping 60). Project cards, stats, FAQ, post rows, buttons. */
export const SPRING_UI: Transition = { type: "spring", stiffness: 500, damping: 60, mass: 1, delay: 0 };

/** Soft spring for a group of blocks that enters together (Event Highlights, clubs, holders). */
export const SPRING_SOFT: Transition = { type: "spring", stiffness: 200, damping: 40, mass: 1, delay: 0 };

/** Work template: info row and gallery rise 20px with a 0.2s delay. */
export const SPRING_INFO: Transition = { type: "spring", stiffness: 400, damping: 40, mass: 1, delay: 0.2 };

/** About template: pure fade, spring bounce 0.2 over 0.4s. */
export const SPRING_FADE: Transition = { type: "spring", bounce: 0.2, duration: 0.4 };

/** FAQ answer fade-in. */
export const FADE: Transition = { type: "tween", duration: 0.3, ease: [0.44, 0, 0.56, 1], delay: 0 };

/** Framer link colour transition from preset p-1ogo7qf (`transition: color .2s cubic-bezier(.12,.23,.5,1)`). */
export const LINK_TRANSITION = "color 0.2s cubic-bezier(0.12, 0.23, 0.5, 1)";

/** The 500/60 spring sampled as a CSS `linear()` easing (about 0.6s). Same string as in the shell CSS modules. */
export const CSS_SPRING =
  "linear(0, 0.0981, 0.2624, 0.4154, 0.5418, 0.6424, 0.7212, 0.7828, 0.8308, 0.8683, 0.8974, 0.9201, 0.9378, 0.9515, 0.9623, 0.9706, 0.9771, 0.9822, 0.9861, 0.9892, 0.9916, 0.9934, 0.9949, 0.996, 1)";

/** The appear effects used on the site: how far the block starts below, how much must be visible, how it moves. */
export const APPEAR_EFFECTS = {
  /** Default: fade + rise 40px, tween 1s, plays as soon as the block touches the viewport. */
  up: { y: 40, amount: 0, transition: TWEEN },
  /** Groups: fade + rise 50px, soft spring, plays when half of it is visible. */
  group: { y: 50, amount: 0.5, transition: SPRING_SOFT },
  /** Work info rows: rise 20px, spring 400/40 with 0.2s delay, half visible. */
  info: { y: 20, amount: 0.5, transition: SPRING_INFO },
  /** Fade only, spring bounce 0.2, half visible (About sections). */
  fade: { y: 0, amount: 0.5, transition: SPRING_FADE },
} as const;

export type AppearEffect = keyof typeof APPEAR_EFFECTS;
