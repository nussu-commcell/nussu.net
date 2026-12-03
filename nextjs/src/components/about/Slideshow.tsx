"use client";

import { animate, motion, useMotionValue, useTransform, type AnimationPlaybackControls } from "motion/react";
import { Children, useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import s from "./Slideshow.module.css";

// Port of the Framer Slideshow used by "NUSSU Committees": direction left, one item at a time,
// autoplay every 1.9s with a spring (stiffness 200, damping 40), draggable, 4 looped copies,
// neighbouring slides stay visible (overflow visible).
const COPIES = 4;
const SPRING = { type: "spring", stiffness: 200, damping: 40 } as const;
const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function Slideshow({ children, gap = 36, interval = 1.9 }: { children: ReactNode; gap?: number; interval?: number }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const rootRef = useRef<HTMLElement>(null);
  const ulRef = useRef<HTMLUListElement>(null);
  const [item, setItem] = useState(0);
  const [idx, setIdx] = useState(n);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [dragging, setDragging] = useState(false);
  const p = useMotionValue(0);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const isDragging = useRef(false);
  const unit = item + gap;
  const setW = n * unit;
  const x = useTransform(p, (v) => (setW ? wrap(-setW, -2 * setW, v) : 0));

  // measure a slide (they are as wide as the list)
  useEffect(() => {
    const ul = ulRef.current;
    if (!ul) return;
    const measure = () => setItem(ul.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ul);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!unit) return;
    anim.current?.stop();
    p.set(-idx * unit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    const vis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const goTo = useCallback(
    (i: number) => {
      setIdx(i);
      anim.current?.stop();
      anim.current = animate(p, -i * unit, SPRING);
    },
    [p, unit],
  );

  useEffect(() => {
    if (!unit || !inView || !visible || dragging) return;
    const t = setTimeout(() => goTo(idx + 1), interval * 1000);
    return () => clearTimeout(t);
  }, [idx, unit, inView, visible, dragging, interval, goTo]);

  const drag = useRef({ x: 0, p: 0, last: 0, t: 0, v: 0, moved: false });
  const down = (e: PointerEvent) => {
    anim.current?.stop();
    drag.current = { x: e.clientX, p: p.get(), last: e.clientX, t: performance.now(), v: 0, moved: false };
    isDragging.current = true;
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!isDragging.current) return;
    const d = drag.current;
    const now = performance.now();
    d.v = ((e.clientX - d.last) / Math.max(now - d.t, 1)) * 1000;
    d.last = e.clientX;
    d.t = now;
    if (Math.abs(e.clientX - d.x) > 3) d.moved = true;
    p.set(d.p + (e.clientX - d.x));
  };
  const up = (e: PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setDragging(false);
    const d = drag.current;
    const off = e.clientX - d.x;
    const c = Math.round(Math.abs(off) / item);
    const l = c === 0 ? 1 : c;
    let next = idx;
    if (d.v > 200) next = idx - l;
    else if (d.v < -200) next = idx + l;
    else if (off < -item / 2) next = idx + c;
    else if (off > item / 2) next = idx - c;
    goTo(next);
  };

  const all: ReactNode[] = [];
  for (let c = 0; c < COPIES; c++) slides.forEach((sl, i) => all.push(<li key={`${c}-${i}`}>{sl}</li>));

  return (
    <section ref={rootRef} className={s.root} onMouseDown={(e) => e.preventDefault()}>
      <div className={s.clip}>
        <motion.ul
          ref={ulRef}
          className={s.list}
          style={{ x, gap, cursor: dragging ? "grabbing" : "grab" }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onClickCapture={(e) => {
            if (drag.current.moved) {
              e.preventDefault();
              e.stopPropagation();
              drag.current.moved = false;
            }
          }}
        >
          {all}
        </motion.ul>
      </div>
    </section>
  );
}
