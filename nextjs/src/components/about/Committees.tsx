import { LogoGrid } from "./Clubs";
import { COMMITTEES } from "./data";

/** NUSSU Committees: the same logo grid as the clubs and associate bodies (it used to be an auto-scrolling slideshow). */
export function Committees() {
  return <LogoGrid title="NUSSU Committees" list={COMMITTEES} variant="committees" />;
}
