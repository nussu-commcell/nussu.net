import Link from "next/link";
import { latestPosts } from "@/content/blog";
import { Reveal } from "./Reveal";
import h from "./home.module.css";
import s from "./AllBlogs.module.css";

/** Home: the six newest weekly issues, then a link to the full blog. Sits above Follow Us. */
export function AllBlogs() {
  const items = latestPosts.slice(0, 6);
  return (
    <div className={s.section} data-section="All Blogs">
      <div className={s.wrapper}>
        <Reveal className={`${h.sectionName} ${s.head}`}>
          <h2 className="p-1hurup3">All Blogs</h2>
          <Link href="/blog" className={s.all}>
            See all
            <svg viewBox="0 0 256 256" aria-hidden>
              <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
            </svg>
          </Link>
        </Reveal>
        <ul className={s.grid}>
          {items.map((p) => (
            <li key={p.slug} className={s.item}>
              <Reveal perspective={false}>
              <Link href={`/blog/${p.slug}`} className={s.card}>
                <span className={s.media}>
                  <img src={p.cover?.src ?? p.image} alt="" loading="lazy" decoding="async" />
                </span>
                <span className={s.date}>{p.date}</span>
                <span className={s.title}>{p.label ?? p.category}</span>
                {p.topics?.[0] && <span className={s.topic}>{p.topics.slice(0, 2).join(", ")}</span>}
              </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
