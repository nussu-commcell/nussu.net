import Link from "next/link";
import type { ReactNode } from "react";
import { SectionName } from "@/components/ds";
import { type BlogPost, longDate, postByCode } from "@/content/blog";
import { SECTIONS, itemsFor, type BroadcastItem } from "@/content/broadcast-items";
import s from "./Broadcast.module.css";

const URL_RE = /(https?:\/\/[^\s)]*[^\s).,;!?])/g;
const DAY = 864e5;
/** Evaluated once per build: archive sign-ups are judged against the build date. */
const BUILD_TIME = Date.now();

/** Plain text with bare web addresses turned into links. */
function linkify(text: string): ReactNode[] {
  return text.split(URL_RE).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={part} rel="nofollow noopener noreferrer" target="_blank">
        {part.replace(/^https?:\/\/(www\.)?/, "")}
      </a>
    ) : (
      part
    ),
  );
}

/** Sign-ups and applications whose deadline has passed (or whose issue is old and gives none) are archive. */
function isClosed(item: BroadcastItem, issueISO: string, today: number) {
  if (item.sec !== "recruitment") return false;
  if (item.deadline) return new Date(item.deadline + "T23:59:59Z").getTime() < today;
  return new Date(issueISO + "T00:00:00Z").getTime() + 60 * DAY < today;
}

function Item({ item, post, today }: { item: BroadcastItem; post: BlogPost; today: number }) {
  const closed = isClosed(item, post.iso, today);
  const meta = [item.org, item.dates, item.venue].filter(Boolean).join(", ");
  const repeatOf = item.repeat ? postByCode(item.repeat) : undefined;
  return (
    <article id={item.id} className={s.item}>
      <h3 className={s.itemTitle}>{item.title}</h3>
      <p className={s.meta}>
        {meta}
        {closed && <span className={s.badge}>Closed</span>}
      </p>
      {item.deadline && (
        <p className={s.meta}>
          Deadline: <strong>{longDate(item.deadline)}</strong>
        </p>
      )}
      {repeatOf ? (
        <p className={s.repeat}>
          Repeated from <Link href={`/blog/${repeatOf.slug}#${item.repeatId}`}>{repeatOf.date}</Link>.
        </p>
      ) : (
        <div className={s.text}>
          {item.body?.map((b, i) =>
            Array.isArray(b) ? (
              <ul key={i}>
                {b.map((li, j) => (
                  <li key={j}>{linkify(li)}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{linkify(b)}</p>
            ),
          )}
        </div>
      )}
      {!closed && item.links && item.links.length > 0 && (
        <ul className={s.links} aria-label="Links from the organiser">
          {item.links.map((l) => (
            <li key={l.u}>
              <a href={l.u} rel="nofollow noopener noreferrer" target="_blank">
                {l.l}
              </a>
            </li>
          ))}
        </ul>
      )}
      {(item.entity || item.work) && (
        <p className={s.related}>
          On this site:{" "}
          {[...(item.entity ? [item.entity] : []), ...(item.work ?? [])].map((r, i) => (
            <span key={r.href}>
              {i > 0 && ", "}
              <Link href={r.href}>{r.label}</Link>
            </span>
          ))}
        </p>
      )}
    </article>
  );
}

/** The parsed text of one issue: lead, sections of items, source and takedown line. */
export function BroadcastBody({ post }: { post: BlogPost }) {
  const items = itemsFor(post.code);
  const today = BUILD_TIME;
  const nussu = items.filter((i) => i.kind === "NUSSU body").length;
  const repeats = items.length - post.newCount;
  return (
    <div className={s.article}>
      {post.banner && (
        <img
          className={s.banner}
          src={post.banner}
          width={800}
          height={300}
          alt={`This Week with NUSSU banner for ${post.date}`}
          decoding="async"
        />
      )}
      <p className={s.lead}>
        This issue of This Week with NUSSU went out on {post.date}
        {post.label ? `, for ${post.label}` : ""}. It carries {items.length} {items.length === 1 ? "item" : "items"}
        {nussu > 0 ? `, ${nussu} from NUSSU and its bodies` : ""}
        {repeats > 0 ? `. ${repeats} ${repeats === 1 ? "repeats" : "repeat"} an earlier issue` : ""}.
      </p>
      <p className={s.source}>
        Source: <a href={post.legacyUrl} rel="noopener noreferrer" target="_blank">This Week with NUSSU, original issue</a>
      </p>
      {SECTIONS.map(({ key, name }) => {
        const list = items.filter((i) => i.sec === key);
        if (!list.length) return null;
        return (
          <section key={key} className={s.section} aria-label={name}>
            <SectionName>{name}</SectionName>
            {list.map((item) => (
              <Item key={item.id} item={item} post={post} today={today} />
            ))}
          </section>
        );
      })}
      <p className={s.note}>
        Each item is written by the group named on it. To correct or remove one, use the <Link href="/feedback">feedback page</Link>. More
        in the <Link href="/events">events guide</Link> and the <Link href="/blog">blog archive</Link>.
      </p>
    </div>
  );
}
