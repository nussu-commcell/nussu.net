"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LINKTREE_URL } from "./data";
import { Burger } from "./nav/Burger";
import { MenuOverlay } from "./nav/MenuOverlay";
import styles from "./Navigation.module.css";

export type MenuKind = "full" | "five" | "blog" | "work";
export type NavVariant = "default" | "compact" | "home";

/**
 * Framer "Navigation": fixed top bar (logo, burger, Linktree pill) plus the menu overlay.
 * - `current`: href highlighted in the menu. Defaults to the pathname; pass `null` for none or "/" on the 404 page.
 * - `variant`: "default" | "compact" (work and blog pages) | "home".
 * - `bp3`: the page has only three Framer breakpoints (no 1280 to 1439 laptop one).
 * The bar fades and rises 40px over 1s when the page loads (not on "home").
 */
export function Navigation({
  variant = "default",
  current,
  bp3 = false,
  menu,
}: {
  variant?: NavVariant;
  current?: string | null;
  bp3?: boolean;
  menu?: MenuKind;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Sticky header (Edward, 4 Dec 2026): a frosted glass bar fades in once the page scrolls; the smart header
  // below slides it away on scroll down and brings it back on scroll up.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open]);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const active = current === undefined ? pathname : current;
  // Live menus: six entries on the main pages, five on blog posts and the 404, a template menu on work pages.
  const kind: MenuKind = menu ?? (pathname.startsWith("/work/") || pathname.startsWith("/blog/") ? "blog" : "full");
  const animated = variant !== "home";
  // Pages rebuilt from Framer keep Framer's nav offset; every new page uses the home page's offset.
  const framerPage = ["/", "/about", "/resources", "/freshman", "/campus-life", "/yih-reopening"].includes(pathname) || pathname.startsWith("/work/") || pathname.startsWith("/blog/");
  const guide = variant === "default" && !framerPage;
  const cls = [styles.nav, hidden && !open && styles.hidden, styles[variant], guide && styles.guide, bp3 && styles.bp3, pathname === "/about" && styles.about, styles.sticky, scrolled && styles.scrolled, open && styles.open].filter(Boolean).join(" ");

  // Smart header: hide on scroll down, show on scroll up. Never hides near the top, while the menu is
  // open, or while keyboard focus is inside the bar. Passive listener, throttled with rAF.
  useEffect(() => {
    const SHOW_ZONE = 80;
    const DELTA = 8;
    let lastY = window.scrollY;
    let frame = 0;
    const apply = (value: boolean) => {
      setHidden(value);
      document.documentElement.toggleAttribute("data-nav-hidden", value);
    };
    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      if (openRef.current || navRef.current?.contains(document.activeElement)) {
        lastY = y;
        apply(false);
        return;
      }
      if (y <= SHOW_ZONE) {
        lastY = y;
        apply(false);
        return;
      }
      if (y - lastY > DELTA) {
        lastY = y;
        apply(true);
      } else if (lastY - y > DELTA) {
        lastY = y;
        apply(false);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      document.documentElement.removeAttribute("data-nav-hidden");
    };
  }, []);

  return (
    <>
      <motion.nav
        ref={navRef}
        className={cls}
        data-section="Navigation"
        aria-label="Main"
        style={{ transformPerspective: 1200 }}
        initial={animated ? { opacity: 0, y: 40 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.4, 0, 0, 1], delay: 0, type: "tween" }}
        transformTemplate={(_, transform) => `translateX(-50%) ${transform}`}
      >
        <div className={styles.wrapper} data-section="Section Wrapper">
          <div className={styles.holder}>
            <div className={styles.menu} data-section={open ? "Menu Open" : "Menu"}>
              <div className={styles.content} data-section="Menu Content Holder">
                <Link href="/" className={styles.logo} data-section="Logo Holder" onClick={close} aria-label="NUSSU home">
                  <div className={styles.logoImage} data-section="CandyBar Union Blue">
                    <div>
                      <img
                        src="/framer/qupX9Wo64wAOHY9aGIlwZ1Zp5kU.png"
                        width={742}
                        height={205}
                        alt=""
                        decoding="async"
                      />
                    </div>
                  </div>
                </Link>
                <div className={styles.right} data-section="Right Part">
                  <div className={styles.burgerHolder}>
                    <Burger open={open} onToggle={toggle} />
                  </div>
                  <div className={styles.linktreeHolder}>
                    <a className={styles.linktree} href={LINKTREE_URL} target="_blank" rel="noopener" data-section="Variant 1">
                      <p className={styles.linktreeText}>Linktree</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>
      <MenuOverlay open={open} current={active} path={pathname} bp3={bp3} kind={kind} onClose={close} />
    </>
  );
}
