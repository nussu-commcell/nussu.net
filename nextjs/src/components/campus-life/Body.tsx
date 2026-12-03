import styles from "./Sections.module.css";
import hl from "./highlights-generated.module.css";
import { Appear, APPEAR_SPRING } from "./Appear";
import { ProjectItem } from "./ProjectItem";
import { HIGHLIGHT_ROWS, KEY_EVENTS } from "./data";

/** Per-photo object-position from the Framer export (everything else is centred). */
const PHOTO_POS: Record<string, string> = {
  "B6AUgOEAnbpchjk6KUSCTHpUiHk.jpg": "right center",
  "QYykCDjac14z3MFvxmwqZEsTYwM.jpg": "right center",
  "aCCSuZogTQB8107g6EghqLgnH5Y.jpg": "left top",
  "uqkCuWhVLRyHeFp5tQvcrSTAUpk.jpg": "43.4% 50.3%",
  "vsrLaize1kD0RRybXJLlSN5qeAk.jpg": "74.5% 51.1%",
  "kYkIJiPyGGcdeNc1ka9kPc6iKa0.jpg": "right center",
  "c2bWxh0Iu9xFanG1fbUVKlYl1o.jpg": "74.5% 51.1%",
  "rqQNu14mW8e6Ao61sJIYKgpq9lw.jpg": "right center",
  "VhzQ30I149pQ07WiGo1h35bMW4.jpg": "74.5% 51.1%",
  "I0uCApCu3FFATrxW5oeefvorYL8.jpg": "right center",
};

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
                      <img src={`/framer/${p.img}`} alt="" width={p.w} height={p.h} loading="lazy" decoding="async" style={PHOTO_POS[p.img] ? { objectPosition: PHOTO_POS[p.img] } : undefined} />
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
