import type { CSSProperties } from "react";
import { Reveal } from "./Reveal";
import { Ticker } from "./Ticker";
import s from "./home.module.css";

const heading = (size: string, base: string): CSSProperties =>
  ({
    "--framer-font-family": '"Frutiger Bold", "Frutiger Bold Placeholder", sans-serif',
    "--framer-font-size": base,
    "--framer-line-height": "120%",
    "--framer-text-alignment": "center",
    "--framer-text-color": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))",
    "--span-size": size,
  }) as CSSProperties;

const spanStyle = (size: string) => ({ "--framer-font-size": size }) as CSSProperties;

export function Intro() {
  return (
    <div className={s.intro} data-section="Intro">
      <div className={s.tickerBox}>
        <Ticker />
      </div>

      <Reveal className={s.mainText}>
        <div className={s.topText}>
          <div>
            <p className="p-1jkodg8" style={{ "--framer-text-alignment": "center" } as CSSProperties}>
              SINCE — Y:1949
            </p>
          </div>
        </div>
        <div className={s.middleText}>
          {/* Desktop and laptop */}
          <svg className={`${s.heading} ${s.hDesktop} ${s.svgDesktop}`} viewBox="0 0 1208 282">
            <foreignObject width="100%" height="100%" style={{ overflow: "visible" }}>
              <h1 className={s.fx} style={heading("117.2876193620746px", "66.54237288135594px")}>
                <span style={spanStyle("117.2876193620746px")}>Empowering Students,</span>
                <span style={spanStyle("117.2876193620746px")}>
                  <br />
                </span>
                <span style={spanStyle("117.2876193620746px")}>Shaping Futures.</span>
              </h1>
            </foreignObject>
          </svg>
          {/* Tablet */}
          <svg className={`${s.heading} ${s.hTablet}`} viewBox="0 0 740 352">
            <foreignObject width="100%" height="100%" style={{ overflow: "visible" }}>
              <div role="heading" aria-level={1} className={s.fx} style={heading("97.7349233703497px", "67px")}>
                <span style={spanStyle("97.7349233703497px")}>Empowering </span>
                <span style={spanStyle("97.7349233703497px")}>
                  <br />
                </span>
                <span style={spanStyle("97.7349233703497px")}>Students,</span>
                <span style={spanStyle("97.7349233703497px")}>
                  <br />
                </span>
                <span style={spanStyle("97.7349233703497px")}>Shaping Futures.</span>
              </div>
            </foreignObject>
          </svg>
          {/* Phone */}
          <svg className={`${s.heading} ${s.hPhone} ${s.svgPhone}`} viewBox="0 0 315 250">
            <foreignObject width="100%" height="100%" style={{ overflow: "visible" }}>
              <div role="heading" aria-level={1} className={s.fx} style={heading("52.114094004044674px", "30.58410604226283px")}>
                <span style={spanStyle("52.114094004044674px")}>Empowering </span>
                <span style={spanStyle("52.114094004044674px")}>
                  <br />
                </span>
                <span style={spanStyle("52.114094004044674px")}>Students,</span>
                <span style={spanStyle("52.114094004044674px")}>
                  <br />
                </span>
                <span style={spanStyle("52.114094004044674px")}>Shaping </span>
                <span style={spanStyle("52.114094004044674px")}>
                  <br />
                </span>
                <span style={spanStyle("52.114094004044674px")}>Futures.</span>
              </div>
            </foreignObject>
          </svg>
        </div>
      </Reveal>

      <div className={s.scrollCue}>
        <Reveal className={s.cueInner}>
          <div className={s.cueBar}>
            <div className={s.cueTrack} />
            <div className={s.cueDot} />
          </div>
          <div className={`${s.cueLabel} ${s.fx}`}>SCROLL</div>
        </Reveal>
      </div>
    </div>
  );
}
