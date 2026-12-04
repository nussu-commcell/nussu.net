"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The Footer's outer box. It writes its own height to `--fh` so the CSS can pin it with
 * `bottom: min(0px, 100vh - var(--fh))`: a footer shorter than the window is revealed from below as before;
 * a taller one (the sitemap makes it so on phones and short laptops) pins by its top, so no part of it ever
 * stays hidden behind the page body. Before hydration `--fh` is unset and the footer pins at `bottom: 0`.
 */
export function StickyRoot({
  className,
  reveal,
  children,
}: {
  className: string;
  reveal: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !reveal) return;
    const write = () => el.style.setProperty("--fh", `${el.offsetHeight}px`);
    write();
    const ro = new ResizeObserver(write);
    ro.observe(el);
    return () => ro.disconnect();
  }, [reveal]);

  return (
    <div ref={ref} className={className} data-section="Footer" style={reveal ? undefined : { position: "relative", bottom: "auto" }}>
      {children}
    </div>
  );
}
