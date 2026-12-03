import type { CSSProperties } from "react";
import { Appear, ScrollBar } from "./Appear";
import s from "./about.module.css";

const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))";
const center = { "--framer-text-alignment": "center" } as CSSProperties;
const centerGrey = { ...center, "--framer-text-color": GREY } as CSSProperties;

/** Full-height intro. It is sticky, so every following section scrolls over it. */
export function Intro() {
  return (
    <div className={s.intro} data-section="Intro">
      <Appear className={s.mainText} section="Main Text">
        <div className={s.topText}>
          <div className={s.topTextInner}>
            <p className="p-1jkodg8" style={center}>
              SINCE — Y:1949
            </p>
          </div>
        </div>
        <div className={s.middleText}>
          <div className={s.heroTitle}>
            <h1 className="p-1qmdvxg" style={center}>
              About
            </h1>
          </div>
        </div>
        <div className={s.bottomText}>
          <div className={s.bottomTextInner}>
            <p className="p-10y4s5p" style={centerGrey}>
              NUSSU amplifies students&apos; voices and fosters collaboration with the university administration
            </p>
          </div>
        </div>
      </Appear>
      <Appear className={s.scrollDown} section="Scroll Down" centerX>
        <div className={s.scrollLine}>
          <div className={s.scrollLineBase} />
          <ScrollBar className={s.scrollLineBar} />
        </div>
        <div className={s.scrollLabel}>
          <p>SCROLL</p>
        </div>
      </Appear>
    </div>
  );
}
