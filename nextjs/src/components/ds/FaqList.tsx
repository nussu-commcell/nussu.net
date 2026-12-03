"use client";

import { MotionConfig, motion } from "motion/react";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { Appear } from "./Appear";
import { FADE, SPRING_UI } from "./motion";
import styles from "./FaqList.module.css";

export type FaqEntry = {
  q: string;
  /** The answer: a string, or elements such as <p> and <a>. */
  a: ReactNode;
  /** Plain text of the answer for FAQPage schema when `a` is not a string. */
  text?: string;
};

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function Row({ entry, capitalize, startOpen }: { entry: FaqEntry; capitalize: boolean; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const uid = useId();
  const panelId = `${uid}-panel`;
  const questionStyle = capitalize ? undefined : ({ "--framer-text-transform": "none" } as CSSProperties);
  return (
    <div className={`${styles.row} ${open ? styles.lit : ""}`}>
      <h3 className={styles.heading}>
        <button type="button" className={styles.question} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <span className={`p-az4k0m ${styles.questionText}`} style={questionStyle}>
            {entry.q}
          </span>
          <motion.span className={styles.chevron} animate={{ rotate: open ? 180 : 0 }} transition={SPRING_UI}>
            <Chevron />
          </motion.span>
        </button>
      </h3>
      {/* The answer stays in the HTML while closed (height 0), so it is crawled and indexed. */}
      <motion.div
        id={panelId}
        role="region"
        className={styles.panel}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ height: SPRING_UI, opacity: FADE }}
        inert={!open}
      >
        <div className={styles.answer}>{typeof entry.a === "string" ? <p>{entry.a}</p> : entry.a}</div>
      </motion.div>
    </div>
  );
}

/**
 * Accordion of questions, using the Freshman FAQ look and motion (spring 500/60 for the chevron and the row, 0.3s
 * fade for the answer). Unlike the Freshman page the answers are always in the markup, closed by height 0, so the
 * text is visible to search engines. `capitalize` keeps the preset's title case ("When Are NUS FOPs Held?");
 * pass false for sentence case. `openFirst` opens the first answer on load.
 * Pair with `faqSchema()` from ./JsonLd.
 */
export function FaqList({ items, capitalize = true, openFirst = false }: { items: FaqEntry[]; capitalize?: boolean; openFirst?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <Appear className={styles.list} data-section="Faq">
        {items.map((entry, i) => (
          <Row key={entry.q} entry={entry} capitalize={capitalize} startOpen={openFirst && i === 0} />
        ))}
      </Appear>
    </MotionConfig>
  );
}
