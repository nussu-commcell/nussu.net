"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { cx } from "@/components/resources/cx";
import { ArrowRight } from "@/components/resources/ArrowRight";
import type { BlogPost } from "@/content/blog";
import s from "./Resources.module.css";

/** Framer's Post component: the Desktop variant reacts to hover (date +70px, title +30px, title and arrow turn orange); Phone does not. */
const SPRING = { type: "spring", stiffness: 500, damping: 60, mass: 1, delay: 0 } as const;
const ORANGE = "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))";
const ORANGE_CLEAR = "rgba(239, 123, 0, 0)";
const INK = "rgb(17, 17, 17)";
const WHITE = "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))";

export function PostRow({ post, phone }: { post: BlogPost; phone?: boolean }) {
  const [hover, setHover] = useState(false);
  const h = !phone && hover;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cx(s, `framer-UAD3K framer-iBZJg framer-IQW4i framer-13iw2mv ${phone ? "framer-v-lnparm" : "framer-v-13iw2mv"} framer-bd40ib`)}
      style={{ width: "100%" }}
      onMouseEnter={phone ? undefined : () => setHover(true)}
      onMouseLeave={phone ? undefined : () => setHover(false)}
    >
      <div className={cx(s, "framer-15vrymg")}>
        <div className={cx(s, "framer-9d5px5")}>
          <motion.div className={cx(s, "framer-1oyzv4a")} initial={false} animate={{ paddingLeft: h ? 70 : 0 }} transition={SPRING}>
            <div className={cx(s, "framer-hw0lsz")}>
              <p className="p-1jkodg8">{post.date}</p>
            </div>
          </motion.div>
          <motion.div className={cx(s, "framer-12n3h05")} initial={false} animate={{ paddingLeft: h ? 30 : 0 }} transition={SPRING}>
            <div className={cx(s, "framer-bl1jxe")}>
              <motion.h3
                className="p-4hdgv5"
                initial={false}
                animate={{ color: h ? [ORANGE_CLEAR, "rgb(239, 123, 0)"] : INK }}
                transition={h ? { ...SPRING, delay: 0.06 } : { duration: 0 }}
              >
                {post.title}
              </motion.h3>
            </div>
            <motion.div
              className={cx(s, "framer-64jb3-container")}
              initial={false}
              animate={{ opacity: h ? 1 : 0 }}
              transition={SPRING}
              style={{ color: h ? ORANGE : WHITE }}
            >
              <ArrowRight />
            </motion.div>
          </motion.div>
        </div>
        <div className={cx(s, "framer-ennfdx")}>
          <div
            className={cx(s, "framer-gi1d7p")}
            style={{ backgroundColor: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(195, 219, 98))", borderRadius: "4px" }}
          >
            <div
              className={cx(s, "framer-1cke3nh")}
              style={{ "--extracted-r6o4lv": WHITE, "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" } as CSSProperties}
            >
              {phone ? (
                <p
                  className="p-custom"
                  style={{ "--font-selector": "R0Y7TWFucm9wZS01MDA=", "--framer-font-family": '"Manrope", "Manrope Placeholder", sans-serif', "--framer-font-size": "13px", "--framer-font-weight": "500", "--framer-letter-spacing": "0.04em", "--framer-line-height": "180%", "--framer-text-color": `var(--extracted-r6o4lv, ${WHITE})` } as CSSProperties}
                >
                  {post.category}
                </p>
              ) : (
                <p className="p-1jkodg8" style={{ "--framer-text-color": `var(--extracted-r6o4lv, ${WHITE})` } as CSSProperties}>
                  {post.category}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className={cx(s, "framer-1bttnoh")} style={{ backgroundColor: "var(--token-53bffd67-7f50-4dcf-acfc-b8c0ff38d33d, rgb(48, 48, 48))" }} />
    </Link>
  );
}
