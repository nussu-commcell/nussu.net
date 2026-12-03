"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cx } from "@/components/resources/cx";
import s from "./Freshman.module.css";

const ORANGE = "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))";
const INK = "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))";
const SPRING = { type: "spring", stiffness: 500, damping: 60, mass: 1 } as const;
const FADE = { duration: 0.3, ease: [0.44, 0, 0.56, 1] } as const;

/** Feather "chevron-down", as Framer's icon component draws it. */
function ChevronDown({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", transition: "stroke 0.2s" }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

/**
 * One FAQ row (Framer "Close" and "Open" variants). Tap toggles it: the chevron turns 180 degrees and the
 * question and chevron go orange (also on hover), the answer fades in over 0.3s as the row grows (spring 500/60).
 */
export function FaqItem({ containerClass, question, answer }: { containerClass: string; question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const lit = open || hover;
  const toggle = () => setOpen((o) => !o);
  return (
    <div className={cx(s, containerClass)}>
      <motion.div
        layout
        transition={SPRING}
        className={cx(s, `framer-1XD83 framer-kF4jP framer-14h4vop framer-v-14h4vop${open ? " framer-v-1mlhkv6" : ""}`)}
        style={{
          backgroundColor: "var(--token-ca0eb946-0278-4b5f-be23-d71665cd022d, rgba(17, 17, 17, 0))",
          width: "100%",
          borderRadius: 20,
        }}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <motion.div layout transition={SPRING} className={cx(s, "framer-1m9ldfx")}>
          <motion.div layout="position" transition={SPRING} className={cx(s, "framer-1or0g5i")}>
            <div className={cx(s, "framer-1mhrrec")}>
              <h5 className="p-az4k0m" style={{ color: lit ? ORANGE : undefined, transition: "color 0.2s" }}>
                {question}
              </h5>
            </div>
            <motion.div className={cx(s, "framer-1opos71-container")} animate={{ rotate: open ? 180 : 0 }} transition={SPRING}>
              <ChevronDown color={lit ? ORANGE : INK} />
            </motion.div>
          </motion.div>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="answer"
                className={cx(s, "framer-1reykes")}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={FADE}
              >
                <div className={cx(s, "framer-e3nh07")}>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: '"Manrope", "Manrope Placeholder", sans-serif',
                      fontSize: 19,
                      letterSpacing: 0,
                      lineHeight: "1.65em",
                      textAlign: "left",
                      color: INK,
                    }}
                  >
                    {answer}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
