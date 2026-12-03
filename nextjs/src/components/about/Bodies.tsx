import { Appear } from "./Appear";
import { Fill } from "./Fill";
import s from "./about.module.css";

const EXEC = { file: "tzxr9WMt97821LNXaSmg8aniP8.jpg", w: 5042, h: 3361 };
const ORG_DESKTOP = { file: "FIvlB28Zg0Wm8nhbfGshISfkfQ.png", w: 1716, h: 924 };
const ORG_TABLET = { file: "Rp9BfeljhOT5rTwpDKcawh3Waug.png", w: 1716, h: 988 };

function Title({ className, children }: { className: string; children: string }) {
  return (
    <Appear className={className}>
      <h2 className="p-1hurup3">{children}</h2>
    </Appear>
  );
}

/** "47th NUSSU Executive Committee" group photo. Tablet shows its own copy titled "NUSSU Council". */
export function ExecCommittee({ tablet }: { tablet?: boolean }) {
  return (
    <div className={tablet ? `${s.execTSec} ${s.tabletOnly}` : `${s.execSec} ${s.hideTablet}`} data-section="NUSSU Bodies">
      <div className={tablet ? s.execTWrap : s.execWrap}>
        <Appear effect="spring" className={s.inner}>
          <Appear className={s.sectionName} section="Section Name">
            <Title className={s.sectionTitle}>{tablet ? "NUSSU Council" : "47th NUSSU Executive Committee"}</Title>
          </Appear>
          <Appear className={s.groupImg}>
            <Fill img={EXEC} />
          </Appear>
        </Appear>
      </div>
    </div>
  );
}

/** Organisational chart. The title says "46th USSU" on desktop and "47th NUSSU" on phones; tablet has its own copy. */
export function OrgStructure({ tablet }: { tablet?: boolean }) {
  if (tablet) {
    return (
      <div className={`${s.orgTSec} ${s.tabletOnly}`} data-section="NUSSU Bodies">
        <div className={s.orgTWrap}>
          <Appear effect="spring" className={s.inner}>
            <Appear className={s.sectionName} section="Section Name">
              <Title className={s.sectionTitle}>NUSSU Organisational Structure</Title>
            </Appear>
            <Appear className={s.groupImg}>
              <Fill img={ORG_TABLET} />
            </Appear>
          </Appear>
        </div>
      </div>
    );
  }
  return (
    <div className={`${s.orgSec} ${s.hideTablet}`} data-section="NUSSU Bodies">
      <div className={s.orgWrap}>
        <Appear effect="spring" className={s.orgInner}>
          <Appear className={s.sectionName} section="Section Name">
            <div className={`${s.contents} ${s.hidePhone}`}>
              <Title className={s.sectionTitle}>46th USSU Organisational Structure</Title>
            </div>
            <div className={`${s.contents} ${s.phoneOnly}`}>
              <Title className={s.sectionTitle}>47th NUSSU Organisational Structure</Title>
            </div>
          </Appear>
          <Appear className={s.orgImg}>
            <Fill img={ORG_DESKTOP} fit="contain" />
          </Appear>
        </Appear>
      </div>
    </div>
  );
}
