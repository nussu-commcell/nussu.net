"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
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
  // Sticky header (Edward, 4 Dec 2026): a frosted glass bar fades in once the page scrolls.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const active = current === undefined ? pathname : current;
  // Live menus: six entries on the main pages, five on blog posts and the 404, a template menu on work pages.
  const kind: MenuKind = menu ?? (pathname.startsWith("/work/") || pathname.startsWith("/blog/") ? "blog" : "full");
  const animated = variant !== "home";
  // Pages rebuilt from Framer keep Framer's nav offset; every new page uses the home page's offset.
  const framerPage = ["/", "/about", "/resources", "/freshman", "/campus-life", "/yih-reopening"].includes(pathname) || pathname.startsWith("/work/") || pathname.startsWith("/blog/");
  const guide = variant === "default" && !framerPage;
  const cls = [styles.nav, styles[variant], guide && styles.guide, bp3 && styles.bp3, pathname === "/about" && styles.about, styles.sticky, scrolled && styles.scrolled, open && styles.open].filter(Boolean).join(" ");

  return (
    <>
      <motion.nav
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
