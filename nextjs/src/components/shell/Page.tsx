import { Footer } from "./Footer";
import { Navigation, type MenuKind, type NavVariant } from "./Navigation";
import styles from "./Page.module.css";

/**
 * The frame every route except /fop renders in: fixed Navigation, the page body, then the sticky Footer.
 * Put your sections in `children`; do not add Navigation, Footer or the 40px Menu Trigger yourself.
 *
 * Optional props (defaults are the common Framer setup, used by Campus Life, Resources, Freshman, 404):
 * - `laptop`: the page has the extra 1280 to 1439 Framer breakpoint (Home, About, YIH Reopening). Default false.
 * - `nav`: "default" | "compact" (Work and Blog pages: 40px top padding, full bar on phones) | "home".
 * - `current`: menu entry shown in orange. Default: the current pathname. Use "/" on the 404 page.
 * - `trigger`: render the 40px Menu Trigger strip at the end of the body. Default true; false on Home.
 * - `triggerColor`: its colour (YIH Reopening uses #f4f4f4).
 * - `menu`: which menu overlay ("full" six links, "five" for the 404, "blog" five links with stacked address, "work" template menu). Default: by pathname.
 * - `reveal`: sticky footer revealed by the body scrolling over it. Default true; false on YIH Reopening.
 */
export function Page({
  children,
  laptop = false,
  nav = "default",
  current,
  trigger = true,
  triggerColor,
  reveal = true,
  menu,
}: {
  children: React.ReactNode;
  laptop?: boolean;
  nav?: NavVariant;
  current?: string | null;
  trigger?: boolean;
  triggerColor?: string;
  reveal?: boolean;
  menu?: MenuKind;
}) {
  return (
    <div className={styles.root}>
      <Navigation variant={nav} current={current} bp3={!laptop} menu={menu} />
      <main className={styles.body} data-section="Body">
        {children}
        {trigger && (
          <div
            className={styles.trigger}
            data-section="Menu Trigger"
            id="menu-trigger"
            style={triggerColor ? { backgroundColor: triggerColor } : undefined}
          />
        )}
      </main>
      <Footer laptop={laptop} reveal={reveal} />
    </div>
  );
}
