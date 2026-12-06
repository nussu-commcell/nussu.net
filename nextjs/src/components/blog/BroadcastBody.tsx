import Link from "next/link";
import type { ReactNode } from "react";
import { Button, SectionName } from "@/components/ds";
import type { BlogPost } from "@/content/blog";
import { issueSections, type IssueItem } from "@/content/issue-items";
import s from "./Broadcast.module.css";

const INLINE_RE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]*[^\s).,;!?])/g;
const MD_LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
const REL = "nofollow noopener noreferrer";

/** One paragraph: [label](url) and bare web addresses become links, **x** becomes bold. */
function inline(text: string): ReactNode[] {
  return text.split(INLINE_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const md = MD_LINK.exec(part);
    const href = md ? md[2] : part;
    const label = md ? md[1] : part.replace(/^https?:\/\/(www\.)?/, "");
    const external = /^https?:\/\//.test(href);
    return (
      <a key={i} href={href} {...(external ? { target: "_blank", rel: REL } : {})}>
        {label}
      </a>
    );
  });
}

const entityLabel = (href: string) => (href.startsWith("/clubs") ? "Club page" : href.startsWith("/halls") ? "Hall page" : "Committee page");

function Item({ item, post, first }: { item: IssueItem; post: BlogPost; first: boolean }) {
  const alt = (n: number) =>
    `Poster${item.title ? ` for ${item.title}` : item.org ? ` from ${item.org}` : ` in the issue of ${post.date}`}${item.images.length > 1 ? `, image ${n + 1}` : ""}`;
  return (
    <article className={`${s.item} ${item.images.length ? "" : s.itemText}`}>
      {item.images.length > 0 && (
        <div className={s.posters}>
          {item.images.map((im, n) => (
            <a key={im.src} className={s.poster} href={im.src} target="_blank" rel="noopener" aria-label={`Open the full poster${item.title ? ` for ${item.title}` : ""}`}>
              <img
                src={im.src}
                width={im.w}
                height={im.h}
                alt={alt(n)}
                loading={first && n === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </a>
          ))}
        </div>
      )}
      <div className={s.copy}>
        {item.title && <h3 className={s.itemTitle}>{item.title}</h3>}
        {(item.org || item.entity) && (
          <p className={s.meta}>
            {item.org}
            {item.entity && (
              <Link href={item.entity.href} className={s.entity}>
                {entityLabel(item.entity.href)}
              </Link>
            )}
          </p>
        )}
        {item.text.length > 0 && (
          <div className={s.text}>
            {item.text.map((p, i) => (
              <p key={i}>{inline(p)}</p>
            ))}
          </div>
        )}
        {item.ctas.length > 0 && (
          <div className={s.ctas}>
            {item.ctas.map((c, i) => (
              <Button key={c.url + i} href={c.url} variant={i === 0 ? "solid" : "outline"} arrow rel={REL}>
                {c.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/** One weekly issue in full: sections, then a card per item with its poster, text and sign-up links. */
export function BroadcastBody({ post }: { post: BlogPost }) {
  const sections = issueSections(post.code);
  return (
    <div className={s.article}>
      <p className={s.lead}>
        Events, recruitment and notices from NUSSU, clubs, halls and other NUS groups, as emailed to students on {post.date}
        {post.label ? ` for ${post.label}` : ""}.{" "}
        <a href={post.legacyUrl} rel="noopener noreferrer" target="_blank">
          Read the original email
        </a>
      </p>
      {sections.map((sec, si) => (
        <section key={sec.name || "all"} className={s.section} aria-label={sec.name || undefined}>
          {sec.name && <SectionName>{sec.name}</SectionName>}
          <div className={s.items}>
            {sec.items.map((item, i) => (
              <Item key={`${item.title}-${i}`} item={item} post={post} first={si === 0 && i === 0} />
            ))}
          </div>
        </section>
      ))}
      <p className={s.note}>
        Each item is written by the group named on it. To correct or remove one, use the <Link href="/feedback">feedback page</Link>. More
        in the <Link href="/events">events guide</Link> and the <Link href="/blog">blog archive</Link>.
      </p>
    </div>
  );
}
