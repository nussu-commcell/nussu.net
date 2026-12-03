import type { WorkItem } from "@/content/work";
import { relatedWork } from "@/content/work";
import { Appear, workSpring } from "./Appear";
import { ProjectCard } from "./ProjectCard";
import { NavLink } from "./NavLink";
import styles from "./Work.module.css";

const gray = { ["--framer-text-color" as string]: "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, gray)" };

/** Work item page body (the Framer "Content" layer), rendered inside <Page>. */
export function WorkDetail({ item }: { item: WorkItem }) {
  const info: [string, string, string][] = [
    ["Industry", "Type", item.industry],
    ["Client", "Length", item.client],
    ["Service", "Location", item.service],
    ["Date", "Date", item.date],
  ];
  return (
    <div className={styles.content} data-section="Content">
      <div className={styles.wrap} data-section="Section Wrapper">
        <Appear className={styles.head} section="Content" y={20} transition={workSpring} threshold={0.5}>
          <div className={styles.textBox} data-section="Title">
            <div className={styles.rich}>
              <h3 className="p-4hdgv5">{item.title}</h3>
            </div>
          </div>
          <div className={styles.textBox} data-section="Description">
            <div className={styles.rich}>
              {item.body.map((html, i) => (
                <p key={i} className="p-j721g8" dangerouslySetInnerHTML={{ __html: html }} />
              ))}
            </div>
          </div>
        </Appear>
        <Appear className={styles.info} section="Info Holder" y={20} transition={workSpring} threshold={0.5}>
          {info.map(([layer, label, value]) => (
            <div key={layer} className={styles.infoItem} data-section="Description">
              <div className={styles.infoText} data-section={layer}>
                <p className="p-j721g8" style={gray}>{label}</p>
              </div>
              <div className={styles.infoText}>
                <p className="p-j721g8">{value}</p>
              </div>
            </div>
          ))}
        </Appear>
        <Appear className={styles.images} section="Images Holder" y={20} transition={workSpring} initialOpacity={0.001}>
          <div className={styles.imagesInner}>
            {item.gallery.map((g, i) => (
              <div key={g.src + i} className={styles.photo}>
                <div className={styles.photoFill}>
                  <img src={g.src} alt={g.alt} width={g.width} height={g.height} loading={i === 0 ? "eager" : "lazy"} className={styles.cover} />
                </div>
              </div>
            ))}
          </div>
        </Appear>
        <div className={styles.related} data-section="Section Wrapper">
          <div className={styles.sectionName} data-section="Section Name">
            <div className={styles.sectionTitle}>
              <h2 className="p-1hurup3" style={{ ["--framer-text-color" as string]: "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)" }}>RELATED PROJECTS</h2>
            </div>
          </div>
          <div className={styles.cards}>
            {relatedWork(item.slug).map((r) => (
              <ProjectCard key={r.slug} href={`/work/${r.slug}`} title={r.title} src={r.cover.src} alt={r.cover.alt} width={r.cover.width} height={r.cover.height} />
            ))}
          </div>
          <div className={styles.allLink} data-section="All Projects Link">
            <NavLink href="/campus-life">View All Projects</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
