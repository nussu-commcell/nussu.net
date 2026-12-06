import Link from "next/link";
import type { BlogPost } from "@/content/blog";
import s from "./PostList.module.css";

function ArrowRight() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" focusable="false" aria-hidden>
      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
    </svg>
  );
}

/** Rows in the Resources "Post" style: date, title, orange chip, 1px rule; on hover the date and title slide and an arrow shows. */
export function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className={s.list}>
      {posts.map((p) => (
        <li key={p.slug} className={s.item}>
          <Link href={`/blog/${p.slug}`} className={s.row}>
            <span className={s.date}>{p.date}</span>
            <span className={s.thumb} aria-hidden>
              {p.cover && <img src={p.cover.src} width={p.cover.w} height={p.cover.h} alt="" loading="lazy" decoding="async" />}
            </span>
            <span className={s.main}>
              <span className={s.title}>{p.title}</span>
              {p.topics.length > 0 && <span className={s.topics}>{p.topics.join(", ")}</span>}
            </span>
            <span className={s.chip}>{p.category}</span>
            <span className={s.arrow}>
              <ArrowRight />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
