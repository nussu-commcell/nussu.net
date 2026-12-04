"use client";
import { motion } from "motion/react";
import styles from "./Intro.module.css";
import { Appear } from "./Appear";

/**
 * The live site's main-page hero (Campus Life, About, Resources): full-height centred block with the
 * "SINCE — Y:1949" line, the big title, a grey lead and the SCROLL indicator.
 */
export function Intro({
  title = "Campus Life",
  lead = "Find and attend events, browse and join organizations, and showcase your involvement.",
  eyebrow = "SINCE — Y:1949",
}: { title?: string; lead?: string; eyebrow?: string } = {}) {
  return (
    <div className={styles.intro} data-section="Intro">
      <Appear className={styles.mainText} dataSection="Main Text">
        <div className={styles.topText} data-section="Top Text">
          <div className={styles.topLine}>
            <p className="p-1jkodg8" style={{ ["--framer-text-alignment" as string]: "center" }}>{eyebrow}</p>
          </div>
        </div>
        <div className={styles.middleText} data-section="Middle Text">
          <div className={styles.h1Wrap}>
            <h1 className="p-1qmdvxg" style={{ ["--framer-text-alignment" as string]: "center" }}>{title}</h1>
          </div>
        </div>
        <div className={styles.bottomText} data-section="Bottom Text">
          <div className={styles.bottomLine}>
            <p
              className="p-10y4s5p"
              style={{
                ["--framer-text-alignment" as string]: "center",
                ["--framer-text-color" as string]: "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))",
              }}
            >
              {lead}
            </p>
          </div>
        </div>
      </Appear>
      <Appear className={styles.scrollDown} dataSection="Scroll Down" transformTemplate={(_, t) => `translateX(-50%) ${t}`}>
        <div className={styles.track}>
          <div className={styles.line} />
          <motion.div
            className={styles.bar}
            animate={{ y: 20 }}
            transition={{ delay: 0, duration: 1, ease: [0, 0, 1, 1], repeat: Infinity, repeatType: "mirror" }}
          />
        </div>
        <div className={styles.scrollLabel}>
          <p
            style={{
              fontFamily: '"Manrope", "Manrope Placeholder", sans-serif',
              fontSize: 14,
              letterSpacing: "0.1em",
              lineHeight: "120%",
              textAlign: "center",
              color: "rgb(128, 128, 128)",
            }}
          >
            SCROLL
          </p>
        </div>
      </Appear>
    </div>
  );
}
