import { Appear } from "./Appear";
import { Fill } from "./Fill";
import { MESSAGE, MESSAGE_PHONE } from "./data";
import s from "./about.module.css";

const PHOTO = { file: "Ak5tGqw3oOhdDk6QvpSBav7xBA.jpg", w: 3306, h: 4132 };

// Message text is trusted static copy from the Framer publish (br / strong / em / a only).
const html = (parts: string[]) => parts.map((p) => p.replaceAll("<a href=", '<a target="_blank" rel="noopener noreferrer" href='));

function Text({ parts, className }: { parts: string[]; className: string }) {
  return (
    <div className={`${s.pmText} ${className}`}>
      {html(parts).map((p, i) => (
        <h2 key={i} dangerouslySetInnerHTML={{ __html: p }} />
      ))}
    </div>
  );
}

export function PresidentMessage() {
  return (
    <div className={s.pmSec} data-section="President’s Message">
      <div className={s.pmWrap}>
        <Appear className={s.pmName} section="Section Name">
          <div className={s.sectionTitle}>
            <h2 className="p-1hurup3">President’s Message</h2>
          </div>
        </Appear>
        <Appear effect="up" className={s.pmWrap2}>
          <div className={s.pmBox} data-section="2 Columns Image Text">
            <div className={s.pmImg} data-section="Image">
              <Fill img={PHOTO} />
            </div>
            <div className={s.pmRight}>
              <div className={s.pmContent} data-section="Content">
                <Text parts={MESSAGE} className={s.hidePhone} />
                <Text parts={MESSAGE_PHONE} className={s.phoneOnly} />
              </div>
            </div>
          </div>
        </Appear>
      </div>
    </div>
  );
}
