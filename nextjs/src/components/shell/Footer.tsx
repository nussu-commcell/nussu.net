import type { CSSProperties } from "react";
import { ADDRESS, COPYRIGHT_REST, FEEDBACK_URL, FOOTER_GUIDES, FOOTER_LEGAL, SOCIAL_ICONS, SOCIAL_LINKS } from "./data";
import styles from "./Footer.module.css";
import { SocialIcon } from "./footer/SocialIcon";
import { Ticker } from "./footer/Ticker";
import { UnderlineLink } from "./footer/UnderlineLink";
import { Year } from "./footer/Year";

const LIGHT = "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)";
const light = { "--framer-text-color": LIGHT } as CSSProperties;

function Copyright({ small }: { small?: boolean }) {
  return (
    <>
      <div className={styles.copyText}>
        <p className="p-1jkodg8" style={small ? ({ ...light, "--framer-font-size": "12px" } as CSSProperties) : light}>
          {"© "}
          <Year />
          {COPYRIGHT_REST}
        </p>
      </div>
      <div className={styles.copyText}>
        <p className="p-1jkodg8" style={{ ...light, "--framer-text-alignment": "right" } as CSSProperties}>
          Singapore
        </p>
      </div>
    </>
  );
}

function IconLinks() {
  return (
    <div className={styles.icons} data-section="Social">
      {SOCIAL_ICONS.map((s) => (
        <a key={s.icon} className={styles.iconLink} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
          <div className={styles.icon}>
            <SocialIcon icon={s.icon} />
          </div>
        </a>
      ))}
    </div>
  );
}

function TextLinks() {
  return (
    <div className={styles.links} data-section="Social">
      {SOCIAL_LINKS.map((l) => (
        <div className={styles.linkHolder} key={l.href}>
          <UnderlineLink href={l.href}>{l.label}</UnderlineLink>
        </div>
      ))}
    </div>
  );
}

/** The "Guides" column (the hubs) with the legal row on its name line, in the footer's own link style. */
function Guides() {
  return (
    <div className={styles.guides} data-section="Guides">
      <div className={styles.guidesHead}>
        <p className="p-1hurup3" style={light}>
          Guides
        </p>
        <nav className={styles.legal} aria-label="Legal">
          {FOOTER_LEGAL.map((g) => (
            <div className={styles.linkHolder} key={g.href}>
              <UnderlineLink href={g.href} external={false}>
                {g.label}
              </UnderlineLink>
            </div>
          ))}
        </nav>
      </div>
      <nav className={styles.guideGrid} aria-label="Guides">
        {FOOTER_GUIDES.map((g) => (
          <div className={styles.linkHolder} key={g.href}>
            <UnderlineLink href={g.href} external={false}>
              {g.label}
            </UnderlineLink>
          </div>
        ))}
      </nav>
    </div>
  );
}

function TickerItem() {
  return (
    <div className={styles.tickerItem} data-section="Scrolling Text">
      <div className={styles.tickerText}>
        <p className="p-1se7wj">{"GET  IN  TOUCH  "}</p>
      </div>
    </div>
  );
}

/** Desktop, Laptop and Phone share one structure. The Phone footer has no ticker. */
function FooterMain({ kind }: { kind: "desktop" | "laptop" | "phone" }) {
  return (
    <footer className={kind === "desktop" ? styles.footer : `${styles.footer} ${styles[kind]}`} data-section={kind === "laptop" ? "Desktop 2" : kind[0].toUpperCase() + kind.slice(1)}>
      <div className={styles.section} data-section="Section">
        <div className={styles.sectionName} data-section="Section Name" />
        <div className={styles.info} data-section="Info">
          <div className={styles.address} data-section="Address">
            <div className={styles.addressText}>
              <p className="p-10y4s5p" style={light}>
                {ADDRESS}
              </p>
            </div>
          </div>
          <div className={styles.contact} data-section="Contact">
            <div className={styles.linkHolder}>
              <UnderlineLink href={FEEDBACK_URL}>Feedback Form</UnderlineLink>
            </div>
          </div>
          <div className={styles.social} data-section="Social">
            <IconLinks />
            <TextLinks />
          </div>
        </div>
        <Guides />
        <div className={styles.copy} data-section="Info">
          <Copyright small={kind === "phone"} />
        </div>
      </div>
      {kind !== "phone" && (
        <div className={styles.tickerWrap}>
          <div className={styles.tickerBox}>
            <Ticker>
              <TickerItem />
            </Ticker>
          </div>
        </div>
      )}
    </footer>
  );
}

function FooterTablet() {
  return (
    <footer className={styles.tablet} data-section="Tablet">
      <div className={styles.tabletBox}>
        <div className={styles.section} data-section="Section">
          <div className={styles.sectionName} data-section="Section Name" />
          <div className={styles.info} data-section="Info">
            <div className={styles.address} data-section="Address">
              <div className={styles.addressText}>
                <p className="p-10y4s5p" style={light}>
                  {ADDRESS}
                </p>
              </div>
            </div>
            <div className={styles.tabletSide}>
              <div className={styles.tabletSocial} data-section="Social">
                <IconLinks />
                <TextLinks />
              </div>
              <div className={styles.tabletContact} data-section="Contact">
                <div className={styles.linkHolder}>
                  <UnderlineLink href={FEEDBACK_URL}>Feedback Form</UnderlineLink>
                </div>
              </div>
            </div>
          </div>
          <Guides />
          <div className={styles.copy} data-section="Info">
            <Copyright />
          </div>
        </div>
      </div>
      <div className={styles.tickerWrap}>
        <div className={styles.tickerBox}>
          <Ticker>
            <TickerItem />
          </Ticker>
        </div>
      </div>
    </footer>
  );
}

/**
 * The sticky Footer. The page body (z-index 3) sits above it, so it is revealed as you scroll to the bottom.
 * `laptop`: the page has the extra 1280 to 1439 Framer breakpoint (home, about, YIH Reopening).
 * `reveal={false}`: plain footer in the page flow (no sticky reveal), as on YIH Reopening.
 */
export function Footer({ laptop = false, reveal = true }: { laptop?: boolean; reveal?: boolean }) {
  return (
    <div
      className={`${styles.root} ${laptop ? styles.bp4 : styles.bp3}`}
      data-section="Footer"
      style={reveal ? undefined : { position: "relative", bottom: "auto" }}
    >
      <div className={styles.holder}>
        <div className={`${styles.variant} ${styles.vDesktop}`}>
          <FooterMain kind="desktop" />
        </div>
        {laptop && (
          <div className={`${styles.variant} ${styles.vLaptop}`}>
            <FooterMain kind="laptop" />
          </div>
        )}
        <div className={`${styles.variant} ${styles.vTablet}`}>
          <FooterTablet />
        </div>
        <div className={`${styles.variant} ${styles.vPhone}`}>
          <FooterMain kind="phone" />
        </div>
      </div>
    </div>
  );
}
