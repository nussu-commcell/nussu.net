import { Clubs } from "./Clubs";
import { Committees } from "./Committees";
import { ExecCommittee, OrgStructure } from "./Bodies";
import { Intro } from "./Intro";
import { PositionHolders } from "./PositionHolders";
import { PresidentMessage } from "./PresidentMessage";
import { MARKER_IDS } from "./data";
import { ScrollText } from "./ScrollText";
import { Stats } from "./Stats";
import s from "./about.module.css";

/** Framer's "Body": a column of full-width sections. On tablet the sections are re-ordered with CSS `order`. */
export function AboutBody() {
  return (
    <div className={s.body}>
      <Intro />
      <div className={s.textAnim} data-section="Text Animation">
        <ScrollText />
        <div className={s.marker} id={MARKER_IDS[0]} data-section="text-2 section" />
        <div className={s.marker} id={MARKER_IDS[1]} data-section="text-3 section" />
      </div>
      <ExecCommittee />
      <OrgStructure />
      <Stats />
      <PositionHolders />
      <PresidentMessage />
      <Committees />
      <Clubs />
      <OrgStructure tablet />
      <ExecCommittee tablet />
    </div>
  );
}
