"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Port of Framer's Ticker (horizontal, direction left): the item is repeated until the strip is at
 * least twice as wide as its box, and the strip slides left by one item (rounded up to the box) at
 * `speed` px per second, forever. It pauses while off screen and stays still with reduced motion.
 */
export function Ticker({
  children,
  gap = 10,
  padding = 10,
  speed = 100,
}: {
  children: ReactNode;
  gap?: number;
  padding?: number;
  speed?: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRef = useRef<HTMLLIElement>(null);
  const animRef = useRef<Animation | null>(null);
  const [size, setSize] = useState<{ parent: number; item: number } | null>(null);
  const [reduced, setReduced] = useState(false);

  // Measure the box and one item; re-measure when either changes (breakpoint, fonts, display none to block).
  useEffect(() => {
    const section = sectionRef.current;
    const item = itemRef.current;
    if (!section || !item) return;
    const measure = () => {
      const parent = section.offsetWidth;
      const itemWidth = item.offsetWidth + gap;
      if (!parent || itemWidth <= gap) return;
      setSize((prev) => (prev && prev.parent === parent && prev.item === itemWidth ? prev : { parent, item: itemWidth }));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    ro.observe(item);
    return () => ro.disconnect();
  }, [gap]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    update();
    return () => mq.removeEventListener("change", update);
  }, []);

  const copies = size ? Math.min(Math.round((size.parent / size.item) * 2) + 1, 100) : 0;
  const distance = size ? size.item + size.item * Math.round(size.parent / size.item) : 0;

  useEffect(() => {
    const list = listRef.current;
    const section = sectionRef.current;
    if (!list || !section || reduced || !distance || !speed) return;
    const anim = list.animate(
      { transform: ["translateX(-0px)", `translateX(-${distance}px)`] },
      { duration: (distance / speed) * 1000, iterations: Infinity, easing: "linear" },
    );
    animRef.current = anim;
    let visible = true;
    const sync = () => {
      if (visible && !document.hidden) anim.play();
      else anim.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(section);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      anim.cancel();
      animRef.current = null;
    };
  }, [distance, speed, reduced]);

  const base = {
    display: "flex",
    width: "100%",
    height: "100%",
    maxWidth: "100%",
    maxHeight: "100%",
    placeItems: "center",
    margin: 0,
    listStyleType: "none",
  } as const;

  return (
    <section style={{ ...base, padding, opacity: size ? 1 : 0, overflow: "hidden" }} ref={sectionRef}>
      <ul
        ref={listRef}
        style={{ ...base, padding: 0, gap, position: "relative", flexDirection: "row", willChange: "transform", transform: "translateX(-0px)" }}
      >
        <li ref={itemRef}>{children}</li>
        {Array.from({ length: copies }, (_, i) => (
          <li key={i} aria-hidden>
            {children}
          </li>
        ))}
      </ul>
    </section>
  );
}
