"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { useEffect, useSyncExternalStore, type CSSProperties } from "react";
import { ADDRESS, FEEDBACK_URL, NAV_LINKS } from "../data";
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
  onClose,
}: {
  open: boolean;
  current: string | null;
  bp3: boolean;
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
                {NAV_LINKS.map((l) => (
                  <div className={linkStyles.item} key={l.href}>
                    <Link
                      href={l.href}
                      className={`${linkStyles.link} ${current === l.href ? linkStyles.current : ""}`}
                      aria-current={current === l.href ? "page" : undefined}
                      onClick={onClose}
                    >
                      <p className={linkStyles.text}>{l.label}</p>
                    </Link>
                  </div>
                ))}
              </nav>
              <div className={styles.right} data-section="Menu Right Part">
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
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
