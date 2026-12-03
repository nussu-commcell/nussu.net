"use client";
import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import styles from "./Work.module.css";

const spring = { type: "spring", damping: 60, stiffness: 500, mass: 1 } as const;

/** Framer "Project Navigation" card: image zooms to 109% x 110%, a 50% dark overlay and the title fade in on hover. */
export function ProjectCard({ href, title, src, alt, width, height }: { href: string; title: string; src: string; alt: string; width: number; height: number }) {
  const [hover, setHover] = useState(false);
  return (
    <div className={styles.cardCell}>
      <div className={styles.cardVariant} data-section="Variant" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <Link href={href} className={styles.card} data-section="Container">
          <motion.div
            className={styles.cardImage}
            data-section="Project Image"
            initial={false}
            animate={hover ? { width: "109%", height: "110%", top: "-5.02137%", left: "-4.46429%" } : { width: "100%", height: "100%", top: "0%", left: "0%" }}
            transition={spring}
          >
            <div className={styles.cardImageFill}>
              <img src={src} alt={alt} width={width} height={height} loading="lazy" className={styles.cover} />
            </div>
            <motion.div className={styles.cardOverlay} initial={false} animate={{ backgroundColor: hover ? "rgba(34, 34, 34, 0.5)" : "rgba(34, 34, 34, 0)" }} transition={spring}>
              {hover && <p className={`p-10y4s5p ${styles.cardTitle}`}>{title}</p>}
            </motion.div>
          </motion.div>
        </Link>
      </div>
    </div>
  );
}
