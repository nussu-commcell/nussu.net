"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useEffect, useSyncExternalStore, type CSSProperties } from "react";
import { ADDRESS, FEEDBACK_URL, NAV_CHILDREN, NAV_LINKS, NAV_LINKS_FIVE, NAV_LINKS_WORK, WORK_MENU_EMAIL, WORK_MENU_SITE } from "../data";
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

const ease = [0.4, 0, 0, 1] as const;
const transition = { duration: 0.5, ease, delay: 0 };

/**
 * The menu overlay: slides down 40px and fades in over 0.5s, out the same way.
 * `bp3`: the page only has three Framer breakpoints (the tablet layout runs up to 1439px).
 */
export function MenuOverlay({
  open,
  current,
  bp3,
  kind = "full",
  onClose,
}: {
  open: boolean;
  current: string | null;
  bp3: boolean;
  kind?: "full" | "five" | "blog" | "work";
  onClose: () => void;
}) {
  const isClient = useIsClient();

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
            <div className={styles.holder} data-section="Menu Width Holder">
              <nav className={styles.left} data-section="Menu Left Part" aria-label="Menu">
                {(kind === "work" ? NAV_LINKS_WORK : kind === "five" || kind === "blog" ? NAV_LINKS_FIVE : NAV_LINKS).map((l) => {
                  const isCurrent = kind !== "work" && current === l.href;
                  const cls = `${linkStyles.link} ${isCurrent ? linkStyles.current : ""}`;
                  const kids = kind === "work" ? undefined : NAV_CHILDREN[l.href];
                  return (
                    <div className={linkStyles.item} key={l.href}>
                      {l.href.startsWith("mailto:") ? (
                        <a href={l.href} rel="noopener" className={cls} onClick={onClose}>
                          <p className={linkStyles.text}>{l.label}</p>
                        </a>
                      ) : (
                        <Link href={l.href} className={cls} aria-current={isCurrent ? "page" : undefined} onClick={onClose}>
                          <p className={linkStyles.text}>{l.label}</p>
                        </Link>
                      )}
                      {kids && (
                        <ul className={linkStyles.children} aria-label={`${l.label} pages`}>
                          {kids.map((c) => {
                            const childCurrent = current === c.href || (current?.startsWith(`${c.href}/`) ?? false);
                            return (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  className={`${linkStyles.child} ${childCurrent ? linkStyles.current : ""}`}
                                  aria-current={current === c.href ? "page" : undefined}
                                  onClick={onClose}
                                >
                                  <span className={linkStyles.childText}>{c.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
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
