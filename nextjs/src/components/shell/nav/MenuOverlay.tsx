"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { SPRING_UI } from "../../ds/motion";
import { ADDRESS, FEEDBACK_URL, NAV_CHILDREN, NAV_LINKS, NAV_LINKS_FIVE, NAV_LINKS_WORK, WORK_MENU_EMAIL, WORK_MENU_SITE, type NavChild } from "../data";
import { UnderlineLink } from "../footer/UnderlineLink";
import styles from "./MenuOverlay.module.css";
import linkStyles from "./NavLinkItem.module.css";

const subscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

/** True while the media query matches (client only; the overlay itself renders only on the client). */
function useMedia(query: string) {
  return useSyncExternalStore(
    useCallback(
      (cb: () => void) => {
        const mq = window.matchMedia(query);
        mq.addEventListener("change", cb);
        return () => mq.removeEventListener("change", cb);
      },
      [query],
    ),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const ease = [0.4, 0, 0, 1] as const;
const transition = { duration: 0.5, ease, delay: 0 };

/** The section a page belongs to: the hub itself, or the hub whose pages include it. */
function sectionOf(current: string | null) {
  if (!current) return null;
  if (NAV_CHILDREN[current]) return current;
  for (const [hub, kids] of Object.entries(NAV_CHILDREN)) {
    if (kids.some((c) => current === c.href || current.startsWith(`${c.href}/`))) return hub;
  }
  return null;
}

const isOn = (current: string | null, href: string) => current === href || (current?.startsWith(`${href}/`) ?? false);

/** Phosphor ArrowRight, the site's arrow. */
function Arrow() {
  return (
    <svg className={linkStyles.rowArrow} viewBox="0 0 256 256" aria-hidden="true">
      <path d="M221.66 133.66l-72 72a8 8 0 0 1-11.32-11.32L196.69 136H40a8 8 0 0 1 0-16h156.69l-58.35-58.34a8 8 0 0 1 11.32-11.32l72 72a8 8 0 0 1 0 11.32Z" />
    </svg>
  );
}

/** Feather chevron-down, as on the FAQ rows. */
function Chevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

/**
 * Desktop panel: the hovered (or focused) section's pages in their own column beside the big links, one row each
 * with a short description. Rows rise in one after another on the UI spring; the title slides and turns orange on
 * hover, and the arrow comes in. It sits in the DOM right after its section link, so Tab goes link, its pages, next link.
 */
function Panel({ id, label, kids, current, onClose }: { id: string; label: string; kids: readonly NavChild[]; current: string | null; onClose: () => void }) {
  return (
    <motion.div
      id={id}
      className={styles.panel}
      initial="hidden"
      animate="shown"
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.035 } } }}
    >
      <ul className={linkStyles.rows} aria-label={`${label} pages`}>
        {kids.map((c) => {
          const on = isOn(current, c.href);
          return (
            <motion.li
              key={c.href}
              className={linkStyles.rowItem}
              variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0, transition: SPRING_UI } }}
            >
              <Link
                href={c.href}
                className={`${linkStyles.row} ${on ? linkStyles.current : ""}`}
                aria-current={current === c.href ? "page" : undefined}
                onClick={onClose}
              >
                <span className={linkStyles.rowTitle}>{c.label}</span>
                <span className={linkStyles.rowText}>{c.text}</span>
                <Arrow />
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
}

/** Tablet and phone: the section's pages fold open under its link (one section open at a time). */
function Fold({ id, label, kids, current, onClose }: { id: string; label: string; kids: readonly NavChild[]; current: string | null; onClose: () => void }) {
  return (
    <motion.div
      id={id}
      className={linkStyles.fold}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1, transition: { height: SPRING_UI, opacity: { duration: 0.25, delay: 0.05 } } }}
      exit={{ height: 0, opacity: 0, transition: { height: SPRING_UI, opacity: { duration: 0.15 } } }}
    >
      <ul className={linkStyles.foldList} aria-label={`${label} pages`}>
        {kids.map((c) => {
          const on = isOn(current, c.href);
          return (
            <li key={c.href}>
              <Link
                href={c.href}
                className={`${linkStyles.foldLink} ${on ? linkStyles.current : ""}`}
                aria-current={current === c.href ? "page" : undefined}
                onClick={onClose}
              >
                <span className={linkStyles.foldText}>{c.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}

/**
 * The menu overlay: slides down 40px and fades in over 0.5s, out the same way.
 * `bp3`: the page only has three Framer breakpoints (the tablet layout runs up to 1439px).
 */
export function MenuOverlay({
  open,
  current,
  path,
  bp3,
  kind = "full",
  onClose,
}: {
  open: boolean;
  current: string | null;
  /** The real pathname, so a section page is marked in its list even when `current` names the hub. */
  path: string;
  bp3: boolean;
  kind?: "full" | "five" | "blog" | "work";
  onClose: () => void;
}) {
  const isClient = useIsClient();
  // Panel on desktop with a mouse (1280 up, or 1440 up on three-breakpoint pages); fold-out list everywhere else.
  const panelMode = useMedia(bp3 ? "(min-width: 1440px) and (hover: hover) and (pointer: fine)" : "(min-width: 1280px) and (hover: hover) and (pointer: fine)");
  const [active, setActive] = useState<string | null>(() => sectionOf(current) ?? sectionOf(path));
  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Each time the menu opens, start on the section of the page you are on.
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setActive(sectionOf(current) ?? sectionOf(path));
  }
  useEffect(() => () => {
    if (intent.current) clearTimeout(intent.current);
  }, []);

  // Hover intent: a short wait so a diagonal move towards the panel does not switch sections on the way.
  const hoverTo = (href: string) => {
    if (intent.current) clearTimeout(intent.current);
    intent.current = setTimeout(() => setActive(href), 90);
  };
  const cancelHover = () => {
    if (intent.current) clearTimeout(intent.current);
  };

  // Framer blocks document scrolling while the menu is open.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

  if (!isClient) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <div className={styles.backdrop} key="backdrop" />
          <motion.div
            key="menu"
            className={`${styles.wrapper} ${bp3 ? styles.bp3 : ""}`}
            data-section="Menu Wrapper"
            id="menu"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0, transition }}
            exit={{ opacity: 0, y: -40, transition }}
          >
            <div className={`${styles.holder} ${panelMode && kind !== "work" ? styles.panelMode : ""}`} data-section="Menu Width Holder">
              <nav className={styles.left} data-section="Menu Left Part" aria-label="Menu">
                {(kind === "work" ? NAV_LINKS_WORK : kind === "five" || kind === "blog" ? NAV_LINKS_FIVE : NAV_LINKS).map((l) => {
                  const isCurrent = kind !== "work" && current === l.href;
                  const kids = kind === "work" ? undefined : NAV_CHILDREN[l.href];
                  const isActive = active === l.href;
                  const subId = `menu-${l.href.slice(1) || "home"}`;
                  const cls = [linkStyles.link, isCurrent && linkStyles.current, kids && isActive && panelMode && linkStyles.active].filter(Boolean).join(" ");
                  return (
                    <div
                      className={`${linkStyles.item} ${!panelMode && kids ? linkStyles.foldItem : ""}`}
                      key={l.href}
                      onMouseEnter={panelMode && kind !== "work" ? () => hoverTo(l.href) : undefined}
                      onMouseLeave={panelMode ? cancelHover : undefined}
                      onFocus={panelMode && kind !== "work" ? () => setActive(l.href) : undefined}
                    >
                      <div className={linkStyles.head}>
                        {l.href.startsWith("mailto:") ? (
                          <a href={l.href} rel="noopener" className={cls} onClick={onClose}>
                            <p className={linkStyles.text}>{l.label}</p>
                          </a>
                        ) : (
                          <Link href={l.href} className={cls} aria-current={isCurrent ? "page" : undefined} onClick={onClose}>
                            <p className={linkStyles.text}>{l.label}</p>
                          </Link>
                        )}
                        {kids && !panelMode && (
                          <button
                            type="button"
                            className={`${linkStyles.toggle} ${isActive ? linkStyles.toggleOpen : ""}`}
                            aria-expanded={isActive}
                            aria-controls={subId}
                            aria-label={`${l.label} pages`}
                            onClick={() => setActive(isActive ? null : l.href)}
                          >
                            <Chevron />
                          </button>
                        )}
                      </div>
                      {kids && (
                        <AnimatePresence initial={false}>
                          {isActive &&
                            (panelMode ? (
                              <Panel key="panel" id={subId} label={l.label} kids={kids} current={path} onClose={onClose} />
                            ) : (
                              <Fold key="fold" id={subId} label={l.label} kids={kids} current={path} onClose={onClose} />
                            ))}
                        </AnimatePresence>
                      )}
                    </div>
                  );
                })}
              </nav>
              <div className={styles.right} data-section="Menu Right Part">
                {kind === "work" || kind === "blog" ? (
                  <>
                    {kind === "blog" && (
                      <div className={`${styles.contact} ${styles.workContact}`} data-section="Contact">
                        <UnderlineLink href={FEEDBACK_URL}>Feedback Form</UnderlineLink>
                      </div>
                    )}
                    <div className={`${styles.address} ${styles.workAddress}`} data-section="Address">
                      <div className={styles.addressText}>
                        <p
                          className="p-10y4s5p"
                          style={{ "--framer-text-color": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)" } as CSSProperties}
                        >
                          {kind === "blog" ? (
                            ADDRESS
                          ) : (
                            <>
                              5174 Super Street 3rd Boulevard
                              <br />
                              New York, 82256
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                    {kind === "work" && (
                      <div className={`${styles.contact} ${styles.workContact}`} data-section="Contact">
                        <div className={styles.linkBlock}>
                          <UnderlineLink href={WORK_MENU_EMAIL}>hi@cocobasic.com</UnderlineLink>
                        </div>
                        <div className={styles.linkBlock}>
                          <UnderlineLink href={WORK_MENU_SITE}>cocobasic.com</UnderlineLink>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={styles.address} data-section="Address">
                    <div className={styles.contact} data-section="Contact">
                      <UnderlineLink href={FEEDBACK_URL}>Feedback Form</UnderlineLink>
                    </div>
                    <div className={styles.addressText}>
                      <p
                        className="p-10y4s5p"
                        style={{ "--framer-text-color": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)" } as CSSProperties}
                      >
                        {ADDRESS}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
