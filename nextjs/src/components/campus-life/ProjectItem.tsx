"use client";
import { motion, type Transition } from "motion/react";
import styles from "./ProjectItem.module.css";
import { Appear } from "./Appear";

const spring: Transition = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: "spring" };

const IMG_REST = { left: "0%", top: "0%", width: "100%", height: "100%" };
const IMG_HOVER = { left: "-4.4643%", top: "-5.0214%", width: "109%", height: "110%" };

function ArrowUpRight() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" focusable="false" style={{ userSelect: "none", width: "100%", height: "100%", display: "inline-block", flexShrink: 0 }}>
      <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
    </svg>
  );
}

/** Framer "Project Item": "Variant" (desktop and tablet, hover reveals title and arrow) and "Variant Mobile" (phone). */
export function ProjectItem({ href, img, alt, title }: { href: string; img: string; alt: string; title: string }) {
  return (
    <Appear className={styles.container} dataSection="Project Item">
      <motion.div
        className={`${styles.variant} ${styles.desktop}`}
        data-section="Variant"
        initial="rest"
        animate="rest"
        whileHover="hover"
        tabIndex={0}
      >
        <a className={styles.link} data-section="Container" href={href}>
          <motion.div className={styles.image} data-section="Project Image" variants={{ rest: IMG_REST, hover: IMG_HOVER }} transition={spring}>
            <div className={styles.imgWrap}>
              <img src={`/framer/${img}`} alt={alt} loading="lazy" decoding="async" />
            </div>
            <motion.div className={styles.overlay} variants={{ rest: { backgroundColor: "rgba(0, 0, 0, 0)" }, hover: { backgroundColor: "rgba(0, 0, 0, 0.4)" } }} transition={spring} />
          </motion.div>
          <div className={styles.content} data-section="Content">
            <motion.div
              className={styles.arrowHolder}
              data-section="Arrow"
              variants={{ rest: { opacity: 0, right: 94, top: "calc(52% - 30px)" }, hover: { opacity: 1, right: 25, top: "calc(50% - 30px)" } }}
              transition={spring}
            >
              <div className={styles.arrowBox}>
                <motion.div className={styles.icon} variants={{ rest: { rotate: -135 }, hover: { rotate: 0 } }} transition={spring}>
                  <ArrowUpRight />
                </motion.div>
              </div>
            </motion.div>
            <motion.div className={styles.title} data-section="Title" variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }} transition={spring}>
              <p className="p-10y4s5p" style={{ color: "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))" }}>{title}</p>
            </motion.div>
          </div>
        </a>
      </motion.div>

      <div className={`${styles.variant} ${styles.phone}`} data-section="Variant Mobile" tabIndex={0}>
        <a className={styles.link} data-section="Container" href={href}>
          <div className={styles.image} data-section="Project Image">
            <div className={styles.imgWrap}>
              <img src={`/framer/${img}`} alt={alt} loading="lazy" decoding="async" />
            </div>
            <div className={styles.overlay}>
              <div className={`${styles.content} ${styles.contentMobile}`} data-section="Content">
                <div className={styles.arrowMobile} data-section="Arrow" />
                <div className={styles.title} data-section="Title">
                  <p style={{ fontFamily: '"Manrope", "Manrope Placeholder", sans-serif', fontSize: 22, lineHeight: "180%", color: "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))" }}>{title}</p>
                </div>
              </div>
            </div>
          </div>
        </a>
      </div>
    </Appear>
  );
}
