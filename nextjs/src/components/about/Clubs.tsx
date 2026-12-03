import { Appear } from "./Appear";
import { Fill } from "./Fill";
import { ASSOCIATES, CLUBS, type Club } from "./data";
import s from "./about.module.css";

function Cell({ c }: { c: Club }) {
  return (
    <Appear className={s.cell}>
      <div className={c.fixed ? s.cellImgFixed : s.cellImg} data-section="Image">
        <Fill img={c.img} fit={c.fit} />
      </div>
      <div className={s.cellContent} data-section="Content">
        <div className={s.rich}>
          <h6 className="p-15cm5ks">{c.name}</h6>
        </div>
      </div>
    </Appear>
  );
}

function Grid({ title, list, assoc }: { title: string; list: Club[]; assoc?: boolean }) {
  return (
    <div className={assoc ? s.assocSec : s.clubsSec} data-section="NUSSU Constituent Clubs">
      <div className={assoc ? s.assocWrap : s.clubsWrap}>
        <Appear effect="spring" className={assoc ? s.assocInner : s.clubsInner}>
          <Appear className={s.sectionName} section="Section Name">
            <div className={s.sectionTitle}>
              <h2 className="p-1hurup3">{title}</h2>
            </div>
          </Appear>
          <div className={s.clubGrid}>
            {list.map((c) => (
              <Cell key={c.name} c={c} />
            ))}
            <div className={s.spacer} />
            <div className={s.spacer} />
          </div>
        </Appear>
      </div>
    </div>
  );
}

export function Clubs() {
  return (
    <>
      <Grid title="NUSSU Constituent Clubs" list={CLUBS} />
      <Grid title="NUSSU Associate Bodies" list={ASSOCIATES} assoc />
    </>
  );
}
