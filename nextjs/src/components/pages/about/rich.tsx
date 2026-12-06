import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { FaqEntry } from "@/components/ds";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Text with `[label](href)` links. Internal paths use next/link; http and mailto links open as plain anchors. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const [, label, href] = m;
    out.push(
      href.startsWith("/") ? (
        <Link key={i} href={href}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {label}
        </a>
      ),
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return (
    <>
      {out.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}

/** The same text without link markup, for schema and descriptions. */
export const plain = (text: string) => text.replace(LINK, "$1");

export type Qa = { q: string; a: string };

/** FaqList entries (visible answer with links) from plain Qa pairs; the schema text is the unlinked string. */
export const faqEntries = (items: Qa[]): FaqEntry[] =>
  items.map((i) => ({
    q: i.q,
    a: (
      <p>
        <Rich text={i.a} />
      </p>
    ),
    text: plain(i.a),
  }));

/** Paragraphs from an array of Rich strings, for use inside <Prose>. */
export function Paras({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t, i) => (
        <p key={i}>
          <Rich text={t} />
        </p>
      ))}
    </>
  );
}

/** A list from an array of Rich strings, for use inside <Prose>. */
export function Bullets({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t, i) => (
        <li key={i}>
          <Rich text={t} />
        </li>
      ))}
    </ul>
  );
}
