import styles from "./Sections.module.css";
import hl from "./highlights-generated.module.css";
import { Appear, APPEAR_SPRING } from "./Appear";
import { ProjectItem } from "./ProjectItem";
import { HIGHLIGHT_ROWS, KEY_EVENTS } from "./data";

/** Campus Life body: Key Events (CMS project items), Event Highlights (photo rows), and the 40px spacer above the footer. */
export function CampusBody() {
  return (
    <>
      <div className={styles.body} data-section="Body">
        <div className={styles.keyEvents} data-section="Section Wrapper">
          <Appear className={styles.sectionName} dataSection="Section Name">
            <div className={styles.sectionTitle}>
              <h2 className="p-1hurup3">Key Events</h2>
            </div>
          </Appear>
          <div className={styles.grid}>
            {KEY_EVENTS.map((e) => (
              <ProjectItem key={e.href} href={e.href} img={e.img} alt={e.alt} title={e.title} />
            ))}
          </div>
        </div>
        <div className={styles.highlights} data-section="Section Wrapper">
          <div className={styles.highlightsTitle}>
            <h2 className="p-1hurup3">Event Highlights</h2>
          </div>
          <Appear className={styles.photos} y={50} threshold={0.5} transition={APPEAR_SPRING}>
            {HIGHLIGHT_ROWS.map((row) => (
              <div key={row.cls} className={hl["c" + row.cls]}>
                {row.photos.map((p) => (
                  <Appear key={p.cls} className={hl["c" + p.cls]} y={40} perspective={false} dataSection="Photo Copy">
                    <div className={styles.imgWrap}>
                      <img src={`/framer/${p.img}`} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" />
                    </div>
                  </Appear>
                ))}
              </div>
            ))}
          </Appear>
        </div>
      </div>
    </>
  );
}
