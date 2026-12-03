"use client";

import { LayoutGroup, MotionConfig, motion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { cx } from "@/components/resources/cx";
import { ArrowRight } from "@/components/resources/ArrowRight";
import s from "./Resources.module.css";

/**
 * "Financial Matters": Framer's Card Container with two Card components. Hovering a card sets the container to
 * variant 1 / 2 (the hovered card grows to 60%, the other shrinks), the card to its Hover variant (colour wash
 * fades in, text + button move into the flow) and the other card to Idle. Framer animates every layout change
 * through motion's layout projection with spring 500/60 (the MotionConfig below); a press on card 1 while it is
 * hovered scales it to 0.9 (spring bounce 0.25, 0.45s).
 */
const SPRING = { type: "spring", stiffness: 500, damping: 60, mass: 1, delay: 0 } as const;
const TAP = { scale: 0.9, opacity: 1, transition: { type: "spring", bounce: 0.25, duration: 0.45, delay: 0 } } as const;
const centerX = (_: unknown, generated: string) => `translateX(-50%) ${generated}`;
const R12: CSSProperties = { borderRadius: 12 };
const ROUND: CSSProperties = { backgroundColor: "rgb(255, 255, 255)", borderRadius: "50%" };

type CardCfg = {
  href: string;
  img: string;
  imgW: number;
  imgH: number;
  color: string;
  title: string;
  /** default / hover sub text */
  sub: string;
  subHover: string;
  base: string; // root + base variant class
  vDefault: string;
  vHover: string;
  vIdle: string;
  cls: { wrap: string; img: string; ov: string; color: string; content: string; title: string; tb: string; text: string; btn: string; icon: string };
};

const CARD1: CardCfg = {
  href: "https://www.nus.edu.sg/oam/financial-aid",
  img: "/framer/kv04t8HGmv9SB7hTfOFuazvIKA.png", imgW: 1500, imgH: 1000,
  color: "var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124))",
  title: "Financial Aid",
  sub: "Help supplement your undergraduate study and living expenses",
  subHover: "Supplement your study and living expenses",
  base: "framer-djkEs framer-HlxG6 framer-1kf0omq framer-1b9zdur",
  vDefault: "framer-v-1kf0omq", vHover: "framer-v-12ragj9", vIdle: "framer-v-11jzcz1",
  cls: { wrap: "framer-1kdv26p", img: "framer-1x7oqtk", ov: "framer-v4y3fw", color: "framer-ov0j33", content: "framer-1s1cvvh", title: "framer-4utdau", tb: "framer-1g8qat4", text: "framer-qoqmli", btn: "framer-1v8x1zo", icon: "framer-gz4ax5-container" },
};
const CARD2: CardCfg = {
  href: "https://www.nus.edu.sg/oam/scholarships",
  img: "/framer/KZfpElInJoPJPptpwy0l3Hbfk.png", imgW: 1500, imgH: 1000,
  color: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))",
  title: "Scholarships",
  sub: "Recognition of outstanding academic achievements, leadership qualities, and talents",
  subHover: "Recognition of outstanding students",
  base: "framer-4ITd2 framer-HlxG6 framer-1ljlmn1 framer-1boup9z",
  vDefault: "framer-v-1ljlmn1", vHover: "framer-v-o2i4mz", vIdle: "framer-v-mnbl9x",
  cls: { wrap: "framer-odm8a5", img: "framer-1b1qu2m", ov: "framer-hhdohu", color: "framer-30sf8a", content: "framer-1mg93z5", title: "framer-1g8s6oq", tb: "framer-14kp5hi", text: "framer-19oe244", btn: "framer-97de48", icon: "framer-1w2ud2d-container" },
};

const subStyle = (hover: boolean) =>
  ({
    "--font-selector": hover ? "RlM7TWFucm9wZS1tZWRpdW0=" : "R0Y7U3BhY2UgR3JvdGVzay01MDA=",
    "--framer-font-family": hover ? '"Manrope", "Manrope Placeholder", sans-serif' : '"Space Grotesk", "Space Grotesk Placeholder", sans-serif',
    "--framer-font-size": "18px",
    "--framer-font-weight": "500",
    "--framer-letter-spacing": "-0.02em",
    "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))",
  }) as CSSProperties;

function Card({ c, state, hoverTitle, onEnter }: { c: CardCfg; state: "default" | "hover" | "idle"; hoverTitle: string; onEnter: () => void }) {
  const hover = state === "hover";
  const L = (n: keyof CardCfg["cls"]) => cx(s, c.cls[n]);
  const v = state === "hover" ? c.vHover : state === "idle" ? c.vIdle : c.vDefault;
  return (
    <motion.a
      layout
      layoutDependency={state}
      href={c.href}
      className={cx(s, `${c.base} ${v}`)}
      style={{ height: "100%", width: "100%", ...R12 }}
      target="_blank"
      rel="noopener"
      onMouseEnter={onEnter}
    >
      <motion.div layout layoutDependency={state} className={L("wrap")}>
        <motion.div layout layoutDependency={state} className={L("img")}>
          <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
            <img src={c.img} alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover" }} width={c.imgW} height={c.imgH} />
          </div>
        </motion.div>
        <motion.div layout layoutDependency={state} className={L("ov")} style={{ backgroundColor: "rgba(0, 0, 0, 0.15)" }} />
        <motion.div layout layoutDependency={state} className={L("color")} initial={false} animate={{ opacity: hover ? 1 : 0 }} style={{ backgroundColor: c.color }} />
      </motion.div>
      <motion.div layout layoutDependency={state} className={L("content")}>
        <motion.div
          layout
          layoutDependency={state}
          className={L("title")}
          initial={false}
          animate={{ opacity: state === "idle" ? 0 : 1 }}
          style={{ "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" } as CSSProperties}
        >
          <h3 className="p-1pqa7l9">{hoverTitle}</h3>
        </motion.div>
        <motion.div layout layoutDependency={state} className={L("tb")} transformTemplate={hover ? undefined : centerX}>
          <motion.div
            layout
            layoutDependency={state}
            className={L("text")}
            style={{ "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" } as CSSProperties}
          >
            <p className="p-custom" style={subStyle(hover)}>
              {hover ? c.subHover : c.sub}
            </p>
          </motion.div>
          <motion.div layout layoutDependency={state} className={L("btn")} style={ROUND}>
            <motion.div layout layoutDependency={state} className={L("icon")} style={{ color: "var(--token-419394a1-565d-4952-8ba3-b4f1eb92339c, #050505)" }}>
              <ArrowRight />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.a>
  );
}

export function FinCards() {
  const [active, setActive] = useState<0 | 1 | 2>(0);
  const root = active === 1 ? "framer-v-11wvsfm" : active === 2 ? "framer-v-16gnxlq" : "framer-v-15lpx9p";
  return (
    <MotionConfig transition={SPRING}>
      <LayoutGroup id="fin-cards">
        <motion.div
          layout
          layoutDependency={active}
          className={cx(s, `framer-7AJ8B framer-15lpx9p ${root}`)}
          style={{ height: "100%", width: "100%" }}
          onMouseLeave={() => setActive(0)}
        >
          <motion.div
            layout
            layoutDependency={active}
            className={cx(s, "framer-1blcf2g-container")}
            whileTap={active === 1 ? TAP : undefined}
          >
            <Card c={CARD1} state={active === 1 ? "hover" : active === 2 ? "idle" : "default"} hoverTitle="Financial Aid" onEnter={() => setActive(1)} />
          </motion.div>
          <motion.div layout layoutDependency={active} className={cx(s, "framer-g73zgr-container")}>
            <Card c={CARD2} state={active === 2 ? "hover" : "default"} hoverTitle={active === 1 ? "" : "Scholarships"} onEnter={() => setActive(2)} />
          </motion.div>
        </motion.div>
      </LayoutGroup>
    </MotionConfig>
  );
}
