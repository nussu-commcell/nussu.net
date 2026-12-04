import Link from "next/link";
import type { BlogPost } from "@/content/blog";
import { neighbours } from "@/content/blog";
import { BroadcastBody } from "./BroadcastBody";
import { Appear, blogTween } from "@/components/work/Appear";
import styles from "./Blog.module.css";

const center = { ["--framer-text-alignment" as string]: "center" };
const right = { ["--framer-text-alignment" as string]: "right" };
const ink = { ["--framer-text-color" as string]: "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, #111)" };
/** Text on the orange category badge: white, never ink. */
const onOrange = { ["--framer-text-color" as string]: "#ffffff" };

function Badge({ text, right: r }: { text: string; right?: boolean }) {
  return (
    <div className={`${styles.postCategory} ${r ? styles.postCategoryRight : ""}`} data-section="Category">
      <div className={styles.badge} data-section="Background">
        <div className={styles.badgeText}>
          <p className="p-1jkodg8" style={onOrange}>{text}</p>
        </div>
      </div>
    </div>
  );
}

function Neighbour({ post, side }: { post: BlogPost; side: "left" | "right" }) {
  const r = side === "right";
  return (
    <div className={styles.col}>
      <div className={`${styles.post} ${r ? styles.postRight : ""}`} data-section="Post">
        <Badge text={post.category} right={r} />
        <div className={`${styles.postDate} ${r ? styles.postDateRight : ""}`} data-section="Date">
          <div className={styles.postDateText}>
            <p className="p-1jkodg8" style={r ? right : undefined}>{post.date}</p>
          </div>
        </div>
        <div className={`${styles.postTitle} ${r ? styles.postTitleRight : ""}`} data-section="Title">
          <div className={styles.postTitleText}>
            <p className={`p-1svlon1 ${r ? "" : styles.alignCenterPhone}`} style={r ? right : undefined}>
              <Link href={`/blog/${post.slug}`} className={`p-1ogo7qf ${styles.titleLink}`}>{post.title}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Blog post page body (Framer Body layer): Intro, Content (the parsed issue + more issues), rendered inside <Page>. */
export function BlogPostView({ post }: { post: BlogPost }) {
  const [prev, next] = neighbours(post.slug);
  return (
    <div className={styles.body} data-section="Body">
      <Appear className={styles.intro} section="Intro" y={40} perspective={1200} transition={blogTween}>
        <div className={styles.mainText} data-section="Main Text">
          <div className={styles.topText} data-section="Top Text">
            <div className={styles.date}>
              <p className="p-1jkodg8" style={center}>{post.date}</p>
            </div>
          </div>
          <div className={styles.middleText} data-section="Middle Text">
            <div className={styles.headline}>
              <h1 className="p-1ny00ft" style={center}>{post.title}</h1>
            </div>
          </div>
          <div className={styles.category} data-section="Category">
            <div className={styles.badge} data-section="Background">
              <div className={styles.badgeText}>
                <p className="p-1jkodg8" style={onOrange}>{post.category}</p>
              </div>
            </div>
          </div>
        </div>
      </Appear>
      <div className={styles.content} data-section="Content">
        <div className={styles.wrap} data-section="Section Wrapper">
          <Appear className={styles.articleRow} section="Issue" y={40} perspective={1200} transition={blogTween}>
            <BroadcastBody post={post} />
          </Appear>
          <Appear className={styles.recent} section="Recent Posts" y={40} perspective={1200} transition={blogTween}>
            <Appear className={styles.sectionName} section="Section Name" y={40} perspective={1200} transition={blogTween}>
              <div className={styles.sectionTitle}>
                <h2 className="p-1hurup3" style={ink}>MORE ISSUES</h2>
              </div>
            </Appear>
            <div className={styles.separator} data-section="Separator">
              <div className={styles.rule} />
            </div>
            <div className={styles.prevNext} data-section="Prev / Next">
              {prev && <Neighbour post={prev} side="left" />}
              {next && <Neighbour post={next} side="right" />}
            </div>
            <p className={styles.allLinks}>
              <Link href="/blog">All posts</Link>
              <Link href="/events">Events</Link>
            </p>
          </Appear>
        </div>
      </div>
    </div>
  );
}
