import { Appear } from "./Appear";
import { Fill } from "./Fill";
import { Slideshow } from "./Slideshow";
import { COMMITTEES } from "./data";
import s from "./about.module.css";

export function Committees() {
  return (
    <div className={s.comSec} data-section="NUSSU Committees">
      <div className={s.comWrap} data-section="Section Wrapper">
        <div className={s.comInner}>
          <Appear className={s.sectionName} section="Section Name">
            <div className={s.sectionTitle}>
              <h2 className="p-1hurup3">NUSSU Committees</h2>
            </div>
          </Appear>
          <Appear className={s.comSlides}>
            <Appear effect="up" className={s.comShow}>
              <Slideshow>
                {COMMITTEES.map((c) => (
                  <a key={c.href} className={s.slideCard} href={c.href} rel="noopener">
                    <div className={c.radius === 14 ? s.slideImg14 : s.slideImg12}>
                      <Fill img={c.img} />
                    </div>
                    <div className={s.slideRow}>
                      <div className={s.slideTitle}>
                        <h6 className="p-15cm5ks">{c.name}</h6>
                      </div>
                    </div>
                  </a>
                ))}
              </Slideshow>
            </Appear>
          </Appear>
        </div>
      </div>
    </div>
  );
}
