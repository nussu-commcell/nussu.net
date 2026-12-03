"use client";

import { useEffect, useRef, useState } from "react";
import s from "./home.module.css";

type Variant = "one" | "two" | "three";

const LEAD = "National University of Singapore Students’ Union (NUSSU)";
const REST = " is an autonomous institution that serves as the bridge";
const TAIL = "between the students and the University's senior management.";

/**
 * Framer "Scroll Text" with variantAppearEffect: the base variant colours the name orange. When the
 * "text-2 section" marker is at least half visible the orange moves to the middle clause, and at
 * "text-3 section" to the closing clause. Marker elements are 80px tall and invisible.
 */
export function Info() {
  const two = useRef<HTMLDivElement>(null);
  const three = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<Variant>("one");

  useEffect(() => {
    const a = two.current;
    const b = three.current;
    if (!a || !b) return;
    // Port of Framer's scroll-driven variantAppearEffect (targets text-2 and text-3, threshold 0.5 of the
    // viewport height, element offset minus 1): variant two from text-2's trigger point, three from text-3's.
    const update = () => {
      const y = window.scrollY;
      const lag = 0.5 * window.innerHeight + 1;
      const c0 = a.getBoundingClientRect().top + y - lag;
      const c1 = b.getBoundingClientRect().top + y - lag;
      setVariant(y >= c1 ? "three" : y >= c0 ? "two" : "one");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={s.info} data-section="Info">
      <div className={s.sticky}>
        <div className={s.stickyInner}>
          <div className={s.scrollText}>
            <p className="p-1gat2ei" style={{ "--framer-text-color": "rgb(82, 82, 82)" } as React.CSSProperties}>
              {variant === "one" && (
                <>
                  <span className={s.orange}>{LEAD}</span>
                  {REST} {TAIL}
                </>
              )}
              {variant === "two" && (
                <>
                  {LEAD}
                  <span className={s.orange}>{REST}</span>
                  <span style={{ color: "rgb(255, 255, 255)" }}> </span>
                  {TAIL}
                </>
              )}
              {variant === "three" && (
                <>
                  {LEAD}
                  {REST} <span className={s.orange}>{TAIL}</span>
                </>
              )}
            </p>
            <p className="p-1gat2ei" style={{ "--framer-text-color": variant === "three" ? "rgb(255, 255, 255)" : "rgb(82, 82, 82)" } as React.CSSProperties}>
              <br />
            </p>
          </div>
        </div>
      </div>
      <div ref={two} className={s.sentinel} id="text-2" data-section="text-2 section" />
      <div ref={three} className={s.sentinel} id="text-3" data-section="text-3 section" />
    </div>
  );
}
