"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import s from "./Lanyard.module.css";

const LanyardScene = dynamic(() => import("./LanyardScene"), { ssr: false });

function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Port of Framer's "Lanyard" code component (three.js + rapier). The still render stays as the loading and
 * fallback state (reduced motion, no WebGL); the physics scene loads lazily once the hero is near the viewport.
 */
export function Lanyard({ free = false }: { free?: boolean } = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [shift, setShift] = useState(0);
  useEffect(() => {
    if (!free) return;
    const f = () => setShift(window.innerWidth >= 1280 ? 336 : 0);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, [free]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !canUseWebGL()) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEnabled(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={s.root}>
      {free ? (
        <img
          src="/framer/LEMeC3BZL0uCkeLINvszfLIJAKo.jpg"
          alt=""
          className={`${s.freeStill} ${ready ? s.stillHidden : ""}`}
        />
      ) : (
      <picture className={`${s.still} ${ready ? s.stillHidden : ""}`}>
        <source media="(max-width: 809.98px)" srcSet="/framer/lanyard-card-sm.webp" />
        <source media="(max-width: 1439.98px)" srcSet="/framer/lanyard-card-md.webp" />
        <img src="/framer/lanyard-card-lg.webp" alt="" width={1680} height={952} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
      </picture>
      )}
      {enabled ? (
        <div className={s.live}>
          <LanyardScene onReady={() => setReady(true)} shiftPx={shift} />
        </div>
      ) : null}
    </div>
  );
}
