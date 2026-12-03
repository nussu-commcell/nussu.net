"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { CSSProperties } from "react";
import { Appear } from "./Appear";
import { MISSION, STATS, VISION, WORDS } from "./data";
import { PositionHolders } from "./PositionHolders";
import s from "./about.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))";
const center = { "--framer-text-alignment": "center" } as CSSProperties;

/** One number tile ("Numbers" component): hovering turns the number dark and closes the gap to its label. */
function Stat({ amount, label }: { amount: string; label: string }) {
  const [hover, setHover] = useState(false);
  return (
    <div className={s.numberBox}>
      <div
        className={s.numRoot}
        style={{ "--num-color": hover ? "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, #111)" : undefined } as CSSProperties}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* Framer: colour swaps instantly, the gap to the label moves with the component's spring (500 / 60) */}
        <motion.div
          className={s.numText}
          initial={false}
          animate={{ gap: hover ? 0 : 16 }}
          transition={{ type: "spring", stiffness: 500, damping: 60, mass: 1 }}
        >
          <div className={s.numAmount}>
            <p className="p-19go1jj" style={{ ...center, "--framer-text-color": "var(--num-color)" } as CSSProperties}>
              {amount}
            </p>
          </div>
          <div className={s.numLabel}>
            <p className="p-j721g8" style={center}>
              {label}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <div className={`${s.statsSec}`} data-section="Stats">
      <div className={s.statsWrap}>
        <Appear className={s.numbers} section="Numbers">
          {STATS.map((x) => (
            <Stat key={x.label} {...x} />
          ))}
        </Appear>
        <Appear className={s.words} section="Services">
          <div className={s.wordA}>
            <p className={s.word}>{WORDS[0]}</p>
          </div>
          <div className={s.wordB}>
            <p className={s.word}>{WORDS[1]}</p>
          </div>
          <div className={s.wordC}>
            <p className={s.word}>{WORDS[2]}</p>
          </div>
        </Appear>
        <Appear className={s.vm} section="Services">
          <div className={s.vmCol} data-section="Content Left">
            <div className={s.vmText} data-section="Text 01">
              <div className={s.vmTitleWrap}>
                <div className={s.vmTitle}>
                  <p className={s.vmHead}>Our Vision</p>
                </div>
              </div>
              <div className={s.vmPara}>
                <p className="p-10y4s5p" style={{ "--framer-text-color": GREY } as CSSProperties}>
                  {VISION}
                </p>
              </div>
            </div>
          </div>
          <div className={s.vmColR} data-section="Content Right">
            <div className={s.vmText} data-section="Text 03">
              <div className={s.vmTitleWrap}>
                <div className={s.vmTitle}>
                  <p className={s.vmHead}>Our Mission</p>
                </div>
              </div>
              <div className={s.vmPara}>
                <p className="p-10y4s5p" style={{ "--framer-text-color": GREY } as CSSProperties}>
                  {MISSION}
                </p>
              </div>
            </div>
          </div>
        </Appear>
      </div>
      {/* Tablet only: the position holders sit inside Stats there. */}
      <PositionHolders tablet />
    </div>
  );
}
