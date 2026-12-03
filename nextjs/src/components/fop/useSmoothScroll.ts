"use client";

import { useEffect } from "react";

const ease = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/**
 * Framer's "Smooth Scroll" component (Lenis, intensity 10 => 1s duration, exponential ease-out).
 * Wheel input is smoothed; touch, keyboard and scrollbar stay native. Elements with
 * `overflow: auto` (the card rails) keep native wheel scrolling.
 */
export function useSmoothScroll(duration = 1) {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>("*").forEach((el) => {
      if (getComputedStyle(el).overflow === "auto") el.setAttribute("data-lenis-prevent", "true");
    });
    let target = window.scrollY;
    let from = target;
    let start = 0;
    let active = false;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      window.scrollTo(0, from + (target - from) * ease(t));
      if (t < 1) raf = requestAnimationFrame(tick);
      else active = false;
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || (e.deltaX === 0 && e.deltaY === 0)) return;
      if (getComputedStyle(document.documentElement).overflow === "hidden") return;
      if ((e.target as HTMLElement | null)?.closest?.("[data-lenis-prevent]")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      from = window.scrollY;
      target = Math.min(limit, Math.max(0, (active ? target : from) + dy));
      start = performance.now();
      active = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!active) target = window.scrollY;
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [duration]);
}
