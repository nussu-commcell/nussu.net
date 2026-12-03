"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatedImage, type AnimatedImageSource } from "./AnimatedImage";
import s from "./Ticker.module.css";

const IMG1: AnimatedImageSource[] = [
  { src: "jlmHInBFH3jXWURSPbIpEWlJkM.jpg" },
  { src: "OnmZVAra9wys6J9OxHYAr9PTw.jpg" },
  { src: "eoqde8JUUCPK5VMdDpq6GxasPgc.jpg" },
];
const IMG2: AnimatedImageSource[] = [
  { src: "CcvmaSKIqMC3DrCWO6nMs4ojoR4.jpg" },
  { src: "fpXeVsxL9u7RIOIOpZ0b2OpP3Vg.jpg" },
  { src: "1UiRfR5OltyBSnvMXP5QbpQew.jpg" },
];
const IMG3: AnimatedImageSource[] = [
  { src: "IYnhbM7Tb5I2oag9oEhrgLaPI.jpg" },
  { src: "9vL8atcUwYP8wCq5r2ol5nu0Wt4.jpg" },
  { src: "mehh8W9FZFg87u093MCP1sXtHI.jpg" },
];
const IMG4: AnimatedImageSource[] = [
  { src: "IBbIjup35eRkChFblahry38tkq8.jpg" },
  { src: "9Fkg4aA2bDXVj7CRt1YZY5QlMA0.jpg" },
  { src: "cw7flTvpOFa1OqE8YuCGzhPVLLk.png" },
];

const SLOTS = 8;
const SPEED = 40; // px per second, Framer Ticker "speed"
const MAX_DUPES = 100;

/**
 * Port of Framer's Ticker (direction left, gap 0, speed 40): one original set plus enough duplicated sets to
 * cover the parent twice, translated by Z = set + set * round(parent / set) with a linear infinite animation.
 */
export function Ticker() {
  const section = useRef<HTMLElement>(null);
  const ul = useRef<HTMLUListElement>(null);
  const first = useRef<HTMLLIElement>(null);
  const last = useRef<HTMLLIElement>(null);
  const [size, setSize] = useState<{ parent: number; set: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const sec = section.current;
      if (!sec || !first.current || !last.current) return;
      const set = last.current.offsetLeft + last.current.offsetWidth - first.current.offsetLeft;
      setSize({ parent: sec.offsetWidth, set });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (section.current) ro.observe(section.current);
    return () => ro.disconnect();
  }, []);

  const dupes = size ? Math.min(Math.round((size.parent / size.set) * 2) + 1, MAX_DUPES) : 0;
  const distance = size ? size.set + size.set * Math.round(size.parent / size.set) : 0;

  useEffect(() => {
    if (!distance || !ul.current) return;
    const a = ul.current.animate(
      { transform: ["translateX(-0px)", `translateX(-${distance}px)`] },
      { duration: (distance / SPEED) * 1000, iterations: Infinity, easing: "linear" },
    );
    const vis = () => (document.hidden ? a.pause() : a.play());
    document.addEventListener("visibilitychange", vis);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      a.cancel();
    };
  }, [distance]);

  const copies = Array.from({ length: dupes * SLOTS }, (_, k) => k);

  return (
    <section ref={section} className={s.section} style={{ opacity: size ? 1 : 0 }}>
      <ul ref={ul} className={s.list}>
        {Array.from({ length: SLOTS }, (_, k) => (
          <li key={k} ref={k === 0 ? first : k === SLOTS - 1 ? last : undefined}>
            <Slot index={k} />
          </li>
        ))}
        {copies.map((k) => (
          <li key={`d${k}`} aria-hidden>
            <Slot index={k % SLOTS} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Slot({ index }: { index: number }) {
  // Framer slots: Separator, Image 1, Separator, Image 2 (240px spacer on top), Separator, Image 3, Separator, Image 4 (spacer).
  const sets = [
    <div key="s0" className={s.sep} />,
    <div key="i1" className={s.col}><AnimatedImage images={IMG1} width={232} height={312} /></div>,
    <div key="s1" className={s.sep} />,
    <div key="i2" className={s.col}><div className={s.spacer} /><AnimatedImage images={IMG2} width={400} height={256} /></div>,
    <div key="s2" className={s.sep} />,
    <div key="i3" className={s.col}><AnimatedImage images={IMG3} width={232} height={312} /></div>,
    <div key="s3" className={s.sep} />,
    <div key="i4" className={s.col}><div className={s.spacer} /><AnimatedImage images={IMG4} width={400} height={256} /></div>,
  ];
  return sets[index];
}

