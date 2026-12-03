"use client";

import { useEffect, type RefObject } from "react";
import { transform } from "motion/react";
import { SCROLL_TARGETS } from "./scrollTargets";

const docTop = (el: HTMLElement) => {
  let n = 0;
  let r: HTMLElement | null = el;
  while (r && r !== document.documentElement) {
    n += r.offsetTop;
    r = r.offsetParent as HTMLElement | null;
  }
  return n;
};

/**
 * Port of Framer's `onScrollTarget` transform effect (threshold 1): state k-1 -> k plays while the
 * k-th trigger scrolls from the bottom edge of the viewport up through its own height.
 */
export function useScrollTargets(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const items = SCROLL_TARGETS.map((t) => ({ t, el: scope.querySelector<HTMLElement>(`.${t.cls}`) }));
    const triggers = new Map<string, HTMLElement | null>();
    for (const { t } of items) for (const s of t.targets) if (s.ref && !triggers.has(s.ref)) triggers.set(s.ref, scope.querySelector<HTMLElement>(`.${s.ref}`));
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = document.documentElement.clientHeight;
      const y = window.scrollY;
      for (const { t, el } of items) {
        if (!el) continue;
        const input: number[] = [];
        const out = { opacity: [] as number[], x: [] as number[], y: [] as number[] };
        let nextStart: number | undefined;
        for (let a = t.targets.length - 1; a >= 1; a--) {
          const trig = triggers.get(t.targets[a].ref as string);
          if (!trig) continue;
          const c = docTop(trig) - vh;
          const end = Math.max(c + trig.clientHeight, 0);
          input.unshift(Math.max(c, 0), nextStart === undefined ? end : Math.min(end, Math.max(nextStart - 1, 0)));
          nextStart = c;
          const prev = t.targets[a - 1];
          const cur = t.targets[a];
          out.opacity.unshift(prev.opacity, cur.opacity);
          out.x.unshift(prev.x, cur.x);
          out.y.unshift(prev.y, cur.y);
        }
        if (!input.length) continue;
        const o = transform(y, input, out.opacity);
        const x = transform(y, input, out.x);
        const ty = transform(y, input, out.y);
        el.style.opacity = String(o);
        el.style.transform = x === 0 && ty === 0 ? "none" : `translateX(${x}px) translateY(${ty}px)`;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [root]);
}
