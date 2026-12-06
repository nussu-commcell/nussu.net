import styles from "./Sections.module.css";
import hl from "./highlights-generated.module.css";
import h from "./Highlights.module.css";
import { Appear, APPEAR_SPRING } from "./Appear";
import { HIGHLIGHT_ROWS } from "./data";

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

/**
 * Event highlights exactly as Edward laid them out on the live site: the same photos, order, rows and crops.
 * Only the gaps are wider. New photos go after the existing rows.
 */
export function EventHighlights() {
  return (
    <Appear className={`${styles.photos} ${h.photos}`} y={50} threshold={0.2} transition={APPEAR_SPRING}>
      {HIGHLIGHT_ROWS.map((row) => (
        <div key={row.cls} className={`${hl["c" + row.cls]} ${h.row}`}>
          {row.photos.map((p, i) => (
            <Appear key={p.cls} className={`${hl["c" + p.cls]} ${h.photo}`} y={40} perspective={false} dataSection="Photo Copy">
              <div className={styles.imgWrap}>
                <img
                  src={`/framer/${p.img}`}
                  alt={`NUSSU event highlight ${i + 1}`}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  style={PHOTO_POS[p.img] ? { objectPosition: PHOTO_POS[p.img] } : undefined}
                />
              </div>
            </Appear>
          ))}
        </div>
      ))}
    </Appear>
  );
}
