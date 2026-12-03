import { Appear } from "./Appear";
import { Fill } from "./Fill";
import { HOLDERS, type Holder } from "./data";
import s from "./about.module.css";

function Card({ h, i }: { h: Holder; i: number }) {
  const card = i < 3 ? s.card12 : i === 3 ? s.card10 : s.card30;
  const name = (
    <div className={s.rich}>
      <h2 className={s.holderName} style={{ fontSize: h.nameSize, lineHeight: `${h.nameSize * 1.5}px` }}>
        {h.name}
      </h2>
    </div>
  );
  const role = (
    <div className={s.rich}>
      <h3 className={s.holderRole}>{h.role}</h3>
    </div>
  );
  const email = (
    <div className={s.rich}>
      <p className="p-u1f85d">
        <em>{h.email}</em>
      </p>
    </div>
  );
  return (
    <Appear className={card}>
      <div className={s.holderImg}>
        <Fill img={h.img} eager />
      </div>
      <div className={s.holderContent} data-section="Content">
        {h.compact ? (
          <>
            {name}
            {role}
            <div className={s.holderEmailWrap}>{email}</div>
          </>
        ) : (
          <>
            <div className={s.holderNameWrap}>
              {name}
              {role}
            </div>
            {email}
          </>
        )}
      </div>
    </Appear>
  );
}

/** NUSSU Constitutional Position Holders. Desktop/phone copy sits in the page flow; the tablet copy sits inside Stats. */
export function PositionHolders({ tablet }: { tablet?: boolean }) {
  return (
    <div className={tablet ? `${s.holdersTSec} ${s.tabletOnly}` : `${s.holdersSec} ${s.hideTablet}`} data-section="NUSSU Bodies">
      <div className={tablet ? s.holdersTWrap : s.holdersWrap}>
        <Appear effect="spring" className={s.inner}>
          <Appear className={s.sectionName} section="Section Name">
            <Appear className={s.sectionTitle}>
              <h2 className="p-1hurup3">NUSSU Constitutional Position Holders</h2>
            </Appear>
          </Appear>
          <div className={tablet ? s.holdersTGrid : s.holdersGrid}>
            {HOLDERS.map((h, i) => (
              <Card key={h.name} h={h} i={i} />
            ))}
          </div>
        </Appear>
      </div>
    </div>
  );
}
