"use client";

import { useEffect, useState } from "react";
import s from "./Ticker.module.css";

export type AnimatedImageSource = { src: string; position?: string };

/** Framer "Animated Images" component: cycles variant 1 -> 2 -> 3 -> 1 every 2 seconds (instant swap). */
export function AnimatedImage({ images, width, height }: { images: AnimatedImageSource[]; width: number; height: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % images.length), 2000);
    return () => clearTimeout(t);
  }, [i, images.length]);
  return (
    <div className={s.animImg} style={{ width, height }}>
      {images.map((im, k) => (
        <img
          key={im.src}
          src={`/framer/${im.src}`}
          alt=""
          decoding="async"
          style={{ objectPosition: im.position ?? "center", visibility: k === i ? "visible" : "hidden" }}
        />
      ))}
    </div>
  );
}
