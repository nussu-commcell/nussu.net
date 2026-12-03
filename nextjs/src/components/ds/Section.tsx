import type { CSSProperties, ReactNode } from "react";
import { Appear } from "./Appear";
import styles from "./Section.module.css";

const INK = "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, #111)";

/**
 * Section Name: the small 16px label that opens every section ("Key Events", "NUSSU Committees"). It is a real
 * <h2> in preset p-1hurup3 (Manrope 500, 16px, +0.05em). Keep it to one to three plain words.
 * `id` lets a Section point `aria-labelledby` at it.
 */
export function SectionName({
  children,
  id,
  color,
  as: Tag = "h2",
  appear = true,
}: {
  children: ReactNode;
  id?: string;
  /** Text colour, default the ink token. */
  color?: string;
  as?: "h2" | "h3";
  appear?: boolean;
}) {
  const inner = (
    <div className={styles.sectionTitle}>
      <Tag id={id} className="p-1hurup3" style={{ "--framer-text-color": color ?? INK } as CSSProperties}>
        {children}
      </Tag>
    </div>
  );
  return appear ? (
    <Appear className={styles.sectionName} data-section="Section Name">
      {inner}
    </Appear>
  ) : (
    <div className={styles.sectionName} data-section="Section Name">
      {inner}
    </div>
  );
}

/**
 * Section: a full-width band that centres its content in the site's content column
 * (1208px, 730px on tablets, 90% on phones) and sets the vertical rhythm (150px above, 75px on phones).
 * - `name`: renders a SectionName first and labels the <section> with it.
 * - `top` / `bottom`: spacing as the site does it. Sections carry space on top only; give the last one
 *   `bottom="default"`. Use "none" when two blocks belong together.
 * - `width`: "content" (default), "narrow" (900px max, for prose) or "full" (edge to edge).
 * - `gap`: space between children inside the column, default 24px (Section Wrapper on Work, Resources).
 */
export function Section({
  children,
  id,
  name,
  top = "default",
  bottom = "none",
  width = "content",
  gap = 24,
  "data-section": dataSection,
}: {
  children: ReactNode;
  id?: string;
  name?: string;
  top?: "default" | "none";
  bottom?: "default" | "none";
  width?: "content" | "narrow" | "full";
  gap?: number;
  "data-section"?: string;
}) {
  const nameId = name && id ? `${id}-name` : undefined;
  const style = {
    "--ds-top": top === "none" ? "0px" : "150px",
    "--ds-top-phone": top === "none" ? "0px" : "75px",
    "--ds-bottom": bottom === "none" ? "0px" : "150px",
    "--ds-bottom-phone": bottom === "none" ? "0px" : "75px",
    "--ds-gap": `${gap}px`,
  } as CSSProperties;
  return (
    <section id={id} className={styles.section} style={style} data-section={dataSection ?? name} aria-labelledby={nameId}>
      <div className={[styles.wrap, width === "narrow" && styles.narrow, width === "full" && styles.full].filter(Boolean).join(" ")}>
        {name && <SectionName id={nameId}>{name}</SectionName>}
        {children}
      </div>
    </section>
  );
}
