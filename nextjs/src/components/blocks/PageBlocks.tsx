import type { CSSProperties } from "react";
import Link from "next/link";
import { ChevronDown, Mail } from "lucide-react";
import { Appear } from "@/components/ds";
import type { Photo } from "./photos";
import s from "./PageBlocks.module.css";

/* Blocks added for the About and event pages. Server components; they sit inside <Block>, which brings the tokens. */

export type LogoTile = { name: string; src: string; href?: string; fit?: "cover" | "contain" };

/** Logo tiles: every tile is a link (site page in the same tab, off-site in a new one) that lifts on hover. */
export function LogoTiles({ items, columns = 5 }: { items: LogoTile[]; columns?: 4 | 5 }) {
  return (
    <ul className={s.tiles} style={{ "--cols": columns } as CSSProperties}>
      {items.map((t) => {
        const inner = (
          <>
            <span className={s.tileImg}>
              <img src={t.src} alt="" loading="lazy" decoding="async" style={{ objectFit: t.fit ?? "cover" }} />
            </span>
            <span className={s.tileName}>{t.name}</span>
          </>
        );
        return (
          <Appear as="li" key={t.name} style={{ minWidth: 0 }}>
            {!t.href ? (
              <div className={s.tile}>{inner}</div>
            ) : /^https?:/.test(t.href) ? (
              <a className={`${s.tile} ${s.tileLink}`} href={t.href} target="_blank" rel="noopener noreferrer">
                {inner}
              </a>
            ) : (
              <Link className={`${s.tile} ${s.tileLink}`} href={t.href}>
                {inner}
              </Link>
            )}
          </Appear>
        );
      })}
    </ul>
  );
}

export type Person = { name: string; role: string; email: string; src: string };

/** Position holders: portrait, name, role and a mailto line. 4 across, 2 on tablets, 1 on phones. */
export function PeopleGrid({ items }: { items: Person[] }) {
  return (
    <ul className={s.people}>
      {items.map((p) => (
        <Appear as="li" key={p.name} style={{ minWidth: 0 }}>
          <div className={s.person}>
            <span className={s.personImg}>
              <img src={p.src} alt={`${p.name}, ${p.role}`} loading="lazy" decoding="async" />
            </span>
            <h3 className={s.personName}>{p.name}</h3>
            <p className={s.personRole}>{p.role}</p>
            <a className={s.personMail} href={`mailto:${p.email}`}>
              <Mail size={15} aria-hidden />
              <span>{p.email}</span>
            </a>
          </div>
        </Appear>
      ))}
    </ul>
  );
}

/** President's message: portrait on the left, one pull quote, the full letter folded under it (all of it stays in the HTML). */
export function MessageQuote({
  photo,
  quote,
  name,
  role,
  html,
}: {
  photo: Photo;
  quote: string;
  name: string;
  role: string;
  html: string;
}) {
  return (
    <Appear className={s.message}>
      <div className={s.messageMedia}>
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" style={photo.position ? { objectPosition: photo.position } : undefined} />
      </div>
      <figure className={s.messageBody}>
        <blockquote className={s.quote}>{quote}</blockquote>
        <figcaption className={s.quoteBy}>
          <strong>{name}</strong>
          <span>{role}, NUS Students&apos; Union</span>
        </figcaption>
        <details className={s.letter}>
          <summary className={s.letterSummary}>
            <span>Read the full message</span>
            <ChevronDown size={18} aria-hidden />
          </summary>
          <div className={s.letterText} dangerouslySetInnerHTML={{ __html: html }} />
        </details>
      </figure>
    </Appear>
  );
}

/** Photos of an event, large, two across (one per row on phones). */
export function Gallery({ items }: { items: Photo[] }) {
  return (
    <ul className={s.gallery}>
      {items.map((p, i) => (
        <Appear as="li" key={p.src + i} style={{ minWidth: 0 }}>
          <figure className={s.shot}>
            <img src={p.src} alt={p.alt} loading="lazy" decoding="async" style={p.position ? { objectPosition: p.position } : undefined} />
          </figure>
        </Appear>
      ))}
    </ul>
  );
}

/** A wide picture with a caption underneath (the 47th Executive Committee, the organisational chart). */
export function Figure({ photo, caption, contain }: { photo: Photo; caption?: string; contain?: boolean }) {
  return (
    <Appear as="div" style={{ width: "100%" }}>
      <figure className={s.figure}>
        <div className={contain ? s.figureContain : s.figureMedia}>
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" style={photo.position ? { objectPosition: photo.position } : undefined} />
        </div>
        {caption && <figcaption className={s.caption}>{caption}</figcaption>}
      </figure>
    </Appear>
  );
}

/** Big value words (e.g. Inclusive, Representative, Credible): one panel each, three across, stacked on phones. */
export function ValueWords({ items }: { items: string[] }) {
  return (
    <ul className={s.values}>
      {items.map((w) => (
        <li key={w} className={s.value}>
          {w}
        </li>
      ))}
    </ul>
  );
}
