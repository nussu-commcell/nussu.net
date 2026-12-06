"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { IMG, MARKER_IDS } from "./data";
import s from "./about.module.css";

// "Scroll Text & Images" (Framer component Asxgm). The block is sticky; as the two invisible marker
// sections below it pass the middle of the viewport the highlighted sentence moves on and the picture
// cross-fades (springs: stiffness 500, damping 60). Framer picks the variant from the scroll position:
// the last marker whose top is above (marker top - 50% of the viewport height) wins.

const SPRING = { type: "spring", stiffness: 500, damping: 60 } as const;

const FIRST = "NUSSU is committed to its vision of being a representative, inclusive, and credible institution";
const MIDDLE = " dedicated to promoting and safeguarding the interests and welfare of NUS students. ";
const LAST = "The Union strives to be approachable and useful, supporting students throughout their university journey.";

const PICTURES = [
  { file: "3aKJ6O4CJ5zaY4fMCmv9nqVvGE.jpg", w: 880, h: 528, alt: "The NUS sign at Kent Ridge, with greenery and faculty buildings behind", cls: s.stPic1 },
  { file: "zwiMPCwVFWQqnPmfB1tkYxZ3sq0.jpg", w: 799, h: 541, alt: "The orange NUS sign against a blue sky", cls: s.stPic2 },
  { file: "AsvHsMkh1Xz7bTFLRnImf8VJs.jpg", w: 965, h: 650, alt: "The NUS sign in front of NUS Business School", cls: s.stPic3 },
];

export function ScrollText() {
  // -1: before the first marker (default variant), 0: text-2, 1: text-3
  const [step, setStep] = useState(-1);

  useEffect(() => {
    const update = () => {
      const line = window.scrollY + window.innerHeight * 0.5;
      let next = -1;
      MARKER_IDS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= line) next = i;
      });
      setStep(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const variant = step < 0 ? s.stV1 : step === 0 ? s.stV2 : s.stV3;

  return (
    <div className={s.stickyHolder}>
      <div className={`${s.stRoot} ${variant}`}>
        <div className={s.stContent}>
          <div className={s.stText}>
            <div className={s.stCopy}>
              <p className={s.stP}>
                {step < 0 && (
                  <>
                    <span className={s.stOrange}>{FIRST}</span>
                    <span className={s.stGrey}> </span>
                    {MIDDLE.trimStart()}
                    {LAST}
                  </>
                )}
                {step === 0 && (
                  <>
                    {FIRST}
                    <span className={s.stOrange}>{MIDDLE}</span>
                    {LAST}
                  </>
                )}
                {step === 1 && (
                  <>
                    {FIRST}
                    {MIDDLE}
                    <span className={s.stOrange}>{LAST}</span>
                  </>
                )}
              </p>
            </div>
          </div>
          {PICTURES.map((p, i) => (
            <motion.div
              key={p.file}
              className={`${s.stPic} ${p.cls}`}
              initial={false}
              animate={{ opacity: Math.max(step, -1) + 1 === i ? 1 : 0 }}
              transition={SPRING}
            >
              <div className={s.fill}>
                <img
                  className={s.fillImg}
                  src={IMG(p.file)}
                  width={p.w}
                  height={p.h}
                  alt={p.alt}
                  decoding="async"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
