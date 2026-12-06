import Link from "next/link";
import { Appear } from "./Appear";
import { Fill } from "./Fill";
import { ASSOCIATES, CLUBS, type Club } from "./data";
import s from "./about.module.css";

function CardBody({ c }: { c: Club }) {
  return (
    <>
      <div className={c.fixed ? s.cellImgFixed : s.cellImg} data-section="Image">
        <Fill img={c.img} fit={c.fit} />
      </div>
      <div className={s.cellContent} data-section="Content">
        <div className={s.rich}>
          <h6 className="p-15cm5ks">{c.name}</h6>
        </div>
      </div>
    </>
  );
}

/** One logo card. The whole card is the link: a site page through next/link, an off-site page in a new tab. */
function Cell({ c }: { c: Club }) {
  const external = c.href?.startsWith("http");
  return (
    <Appear className={s.cell}>
      {!c.href ? (
        <div className={s.cellCard}>
          <CardBody c={c} />
        </div>
      ) : external ? (
        <a className={`${s.cellCard} ${s.cellLink}`} href={c.href} target="_blank" rel="noopener noreferrer">
          <CardBody c={c} />
        </a>
      ) : (
        <Link className={`${s.cellCard} ${s.cellLink}`} href={c.href}>
          <CardBody c={c} />
        </Link>
      )}
    </Appear>
  );
}

const VARIANTS = {
  committees: { sec: s.comSec, wrap: s.clubsWrap, inner: s.clubsInner, section: "NUSSU Committees" },
  clubs: { sec: s.clubsSec, wrap: s.clubsWrap, inner: s.clubsInner, section: "NUSSU Constituent Clubs" },
  associates: { sec: s.assocSec, wrap: s.assocWrap, inner: s.assocInner, section: "NUSSU Associate Bodies" },
} as const;

/** The logo grid shared by the committees, constituent clubs and associate bodies sections. */
export function LogoGrid({ title, list, variant }: { title: string; list: Club[]; variant: keyof typeof VARIANTS }) {
  const v = VARIANTS[variant];
  return (
    <div className={v.sec} data-section={v.section}>
      <div className={v.wrap}>
        <Appear effect="spring" className={v.inner}>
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
      <LogoGrid title="NUSSU Constituent Clubs" list={CLUBS} variant="clubs" />
      <LogoGrid title="NUSSU Associate Bodies" list={ASSOCIATES} variant="associates" />
    </>
  );
}
