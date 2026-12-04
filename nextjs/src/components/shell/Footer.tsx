import Link from "next/link";
import type { CSSProperties } from "react";
import { ADDRESS, COPYRIGHT_REST, FOOTER_LEGAL, FOOTER_SITEMAP, SOCIAL_ICONS, SOCIAL_LINKS, type FooterLink } from "./data";
import styles from "./Footer.module.css";
import { SocialIcon } from "./footer/SocialIcon";
import { StickyRoot } from "./footer/StickyRoot";
import { Ticker } from "./footer/Ticker";
import { UnderlineLink } from "./footer/UnderlineLink";
import { Year } from "./footer/Year";

const LIGHT = "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)";
const light = { "--framer-text-color": LIGHT } as CSSProperties;

/** A small footer link: no underline at rest, a 1px underline grows in on hover (the footer link's underline, reversed). */
function SmallLink({ link, className }: { link: FooterLink; className: string }) {
  const body = (
    <>
      <span className={styles.smallText}>{link.label}</span>
      {link.external && (
        <svg className={styles.ext} viewBox="0 0 256 256" aria-hidden="true">
          <path d="M200 64v104a8 8 0 0 1-16 0V83.3L69.7 197.7a8 8 0 0 1-11.4-11.4L172.7 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8Z" />
        </svg>
      )}
    </>
  );
  return link.external ? (
    <a className={className} href={link.href} target="_blank" rel="noopener">
      {body}
      <span className={styles.srOnly}> (opens in a new tab)</span>
    </a>
  ) : (
    <Link className={className} href={link.href}>
      {body}
    </Link>
  );
}

/** Bottom row: copyright on the left, Privacy and Accessibility small on the right. */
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
      <nav className={styles.legal} aria-label="Legal">
        {FOOTER_LEGAL.map((g) => (
          <SmallLink key={g.href} link={g} className={styles.legalLink} />
        ))}
      </nav>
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

/**
 * Sitemap: every page, one column per section. The section name is the footer's own underline link (it opens
 * the hub); its pages sit under it as small links. 5 columns on desktop and laptop, 3 on tablets, 2 on phones.
 */
function Sitemap() {
  return (
    <nav className={styles.sitemap} aria-label="Sitemap" data-section="Sitemap">
      {FOOTER_SITEMAP.map((group) => (
        <div className={styles.group} key={group.href}>
          <div className={styles.linkHolder}>
            <UnderlineLink href={group.href} external={false}>
              {group.label}
            </UnderlineLink>
          </div>
          <ul className={styles.groupLinks}>
            {group.links.map((l) => (
              <li key={l.href}>
                <SmallLink link={l} className={styles.siteLink} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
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
          <div className={styles.social} data-section="Social">
            <IconLinks />
            <TextLinks />
          </div>
        </div>
        <Sitemap />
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
            </div>
          </div>
          <Sitemap />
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
    <StickyRoot className={`${styles.root} ${laptop ? styles.bp4 : styles.bp3}`} reveal={reveal}>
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
    </StickyRoot>
  );
}
