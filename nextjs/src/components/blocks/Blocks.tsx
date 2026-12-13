import Link from "next/link";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ExternalLink, Globe, Mail, MapPin, MessageSquareText, Phone, Info, TriangleAlert } from "lucide-react";
import { Appear, Button } from "@/components/ds";
import { Facebook, Instagram, Linkedin, Telegram, Tiktok, Youtube } from "./brand-icons";
import { pageInfo } from "@/content/pages";
import { photoForPath, type Photo } from "./photos";
import s from "./Blocks.module.css";

/* ------------------------------------------------------------------ shared types and helpers */

export type IconType = ComponentType<{ size?: number | string; strokeWidth?: number | string; className?: string }>;
export type Action = { label: string; href: string; variant?: "solid" | "outline" | "light" | "outlineLight" | "dark" | "outlineDark" };
export type ChipTone = "orange" | "blue" | "soft" | "outline" | "light";
export type ChipItem = string | { label: string; tone?: ChipTone; icon?: IconType; dot?: boolean };

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(" ");

/** Internal paths use next/link, http opens a new tab, mailto and tel stay plain. */
export function SmartLink({ href, className, children, style }: { href: string; className?: string; children: ReactNode; style?: CSSProperties }) {
  if (/^https?:\/\//.test(href))
    return (
      <a href={href} className={className} style={style} target="_blank" rel="noopener">
        {children}
      </a>
    );
  if (/^(mailto|tel):/.test(href))
    return (
      <a href={href} className={className} style={style}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

function Actions({ items, className }: { items?: Action[]; className?: string }) {
  if (!items?.length) return null;
  return (
    <div className={className ?? s.actions}>
      {items.map((a, i) => (
        <Button key={a.href + a.label} href={a.href} variant={a.variant ?? (i === 0 ? "solid" : "outline")} arrow={i === 0}>
          {a.label}
        </Button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ Chips */

export function Chip({ item }: { item: ChipItem }) {
  const c = typeof item === "string" ? { label: item } : item;
  const Icon = c.icon;
  return (
    <span className={cx(s.chip, s[`chip-${c.tone ?? "soft"}`])}>
      {c.dot && <span className={s.chipDot} aria-hidden />}
      {Icon && <Icon aria-hidden />}
      {c.label}
    </span>
  );
}

export function Chips({ items, className }: { items: ChipItem[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={cx(s.chips, className)}>
      {items.map((c) => (
        <li key={typeof c === "string" ? c : c.label}>
          <Chip item={c} />
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ Block and SectionHead */

/**
 * One section of a page. `title` (h2, one to three plain words) and `intro` form the head; `action` sits on the
 * right. `tone`: "plain" (ground), "tint" (light grey band, full width) or "dark" (ink band).
 * Every block sits the same distance below the one before it (128px desktop, 104px tablet, 72px phone, measured
 * between visible edges: content to content, or to the edge of a tint band), so a page has one vertical rhythm.
 * There is no per-block override on purpose (Edward, 4 Dec 2026). The last block on a page gets `bottom`
 * (CtaBanner adds its own).
 */
export function Block({
  id,
  title,
  intro,
  action,
  tone = "plain",
  bottom = "none",
  top = "default",
  children,
}: {
  id?: string;
  title?: string;
  intro?: ReactNode;
  action?: Action;
  tone?: "plain" | "tint" | "dark";
  bottom?: "default" | "none";
  /** "intro": the block sits straight under a page intro (an H1 and a line), so it starts 48px below it, not a full rhythm step. */
  top?: "default" | "intro";
  children?: ReactNode;
}) {
  const style = {
    "--b-bottom": bottom === "default" ? "150px" : "0px",
    "--b-bottom-p": bottom === "default" ? "75px" : "0px",
  } as CSSProperties;
  const headId = id && title ? `${id}-title` : undefined;
  return (
    <section id={id} className={cx(s.vars, s.block, tone === "tint" && s.tint, tone === "dark" && s.dark, top === "intro" && s.blockAfterIntro)} style={style} aria-labelledby={headId} data-section={title ?? "Block"}>
      <div className={s.wrap}>
        {(title || intro) && <SectionHead id={headId} title={title} intro={intro} action={action} />}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ id, title, intro, action }: { id?: string; title?: string; intro?: ReactNode; action?: Action }) {
  return (
    <Appear className={s.head}>
      <div className={s.headText}>
        {title && (
          <h2 id={id} className={s.h2}>
            {title}
          </h2>
        )}
        {intro && <p className={s.intro}>{intro}</p>}
      </div>
      {action && (
        <div className={s.headAction}>
          <Button href={action.href} variant={action.variant ?? "outline"} arrow>
            {action.label}
          </Button>
        </div>
      )}
    </Appear>
  );
}

/* ------------------------------------------------------------------ PhotoHero */

/** Title size steps by length so long names ("Students' Arts & Social Sciences Club") still fit. */
function titleSize(title: string) {
  const n = title.length;
  if (n <= 14) return { d: "104px", t: "80px", p: "48px" };
  if (n <= 22) return { d: "84px", t: "68px", p: "42px" };
  if (n <= 32) return { d: "68px", t: "58px", p: "36px" };
  return { d: "56px", t: "48px", p: "32px" };
}

/**
 * Page hero: breadcrumbs, eyebrow, the one h1 (Frutiger Bold), grey lead, chips and buttons on the left; a real
 * photo on the right (16:10 on tablets, 4:3 on phones, after the text). `logo` puts the body's crest in a white
 * tile over the photo. `photoTag` is a chip in the photo's top corner. `media` replaces the photo with any element
 * (the Freshman lanyard) on a flat grey stage, square on phones too.
 */
export function PhotoHero({
  eyebrow,
  title,
  lead,
  actions,
  actionsSlot,
  image,
  media,
  logo,
  photoTag,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  chips?: ChipItem[];
  actions?: Action[];
  /** Buttons chosen on the client (an A/B test); used in place of `actions`. */
  actionsSlot?: ReactNode;
  image?: Photo;
  media?: ReactNode;
  logo?: { src: string; alt: string };
  photoTag?: ChipItem;
  breadcrumbs?: ReactNode;
}) {
  const t = titleSize(title);
  const style = { "--h1": t.d, "--h1-t": t.t, "--h1-p": t.p } as CSSProperties;
  return (
    <header className={cx(s.vars, s.hero)} data-section="Hero">
      <div className={s.heroWrap}>
        {breadcrumbs}
        <div className={s.heroGrid}>
          <Appear className={s.heroText}>
            {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
            <h1 className={s.h1} style={style}>
              {title}
            </h1>
            {lead && <p className={s.lead}>{lead}</p>}
            {/* Hero chips removed (Edward, 4 Dec 2026); `chips` stays in the props so callers still compile. */}
            {actionsSlot ? <div className={s.heroActions}>{actionsSlot}</div> : <Actions items={actions} className={s.heroActions} />}
          </Appear>
          <Appear effect="info" className={cx(s.heroMedia, media != null && s.heroStage)} as="div">
            {media ??
              (image && (
                <img src={image.src} alt={image.alt} decoding="async" fetchPriority="high" style={image.position ? { objectPosition: image.position } : undefined} />
              ))}
            {photoTag && (
              <span className={s.heroTag}>
                <Chip item={typeof photoTag === "string" ? { label: photoTag, tone: "light" } : photoTag} />
              </span>
            )}
            {logo && (
              <span className={s.heroLogo}>
                <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" />
              </span>
            )}
          </Appear>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ QuickFacts */

export type Fact = { icon: IconType; label: string; value: ReactNode };

/** Panel of icon + label + value, right under the hero. 4 across (2 on tablets, 1 on phones). */
export function QuickFacts({ items, columns }: { items: Fact[]; columns?: 2 | 3 | 4 }) {
  const cols = columns ?? (items.length === 5 || items.length === 6 ? 3 : Math.min(items.length, 4));
  return (
    <Appear effect="info" style={{ width: "100%" }}>
      <dl className={s.facts} style={{ "--cols": cols } as CSSProperties}>
        {items.map((f) => (
          <div className={s.fact} key={f.label}>
            <span className={s.factIcon} aria-hidden>
              <f.icon size={22} strokeWidth={1.75} />
            </span>
            <div className={s.factBody}>
              <dt className={s.factLabel}>{f.label}</dt>
              <dd className={s.factValue} style={{ margin: 0 }}>
                {f.value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </Appear>
  );
}

/* ------------------------------------------------------------------ Stats */

export type Stat = { value: string; label: string; note?: string };

/** Big orange numbers (the About page stats) over a 1px rule, label under each. */
export function Stats({ items }: { items: Stat[] }) {
  const cols = Math.min(items.length, 4);
  return (
    <Appear style={{ width: "100%" }}>
      <ul className={s.stats} style={{ "--cols": cols, "--cols-t": Math.min(cols, 2) } as CSSProperties}>
        {items.map((it) => (
          <li className={s.stat} key={it.label}>
            <p className={s.statValue}>{it.value}</p>
            <p className={s.statLabel}>{it.label}</p>
            {it.note && <p className={s.statNote}>{it.note}</p>}
          </li>
        ))}
      </ul>
    </Appear>
  );
}

/* ------------------------------------------------------------------ FeatureGrid */

export type Feature = { icon?: IconType; title: string; text?: ReactNode; href?: string; more?: string; chips?: ChipItem[] };

/** Cards with an icon in a tinted tile, a title and short text. `href` makes the card a link with a "more" line. */
export function FeatureGrid({ items, columns = 3, tone = "orange" }: { items: Feature[]; columns?: 2 | 3 | 4; tone?: "orange" | "blue" }) {
  return (
    <ul className={cx(s.grid, tone === "blue" && s["tone-blue"])} style={{ "--cols": columns, "--cols-t": Math.min(columns, 2) } as CSSProperties}>
      {items.map((f) => {
        const inner = (
          <>
            {f.icon && f.chips ? (
              /* Icon on the left, chips (a deadline, a cell) on the top right of the card. */
              <span className={s.featureTop}>
                <span className={s.iconTile} aria-hidden>
                  <f.icon size={26} strokeWidth={1.75} />
                </span>
                <Chips className={s.featureTopChips} items={f.chips} />
              </span>
            ) : (
              <>
                {f.icon && (
                  <span className={s.iconTile} aria-hidden>
                    <f.icon size={26} strokeWidth={1.75} />
                  </span>
                )}
                {f.chips && <Chips items={f.chips} />}
              </>
            )}
            {/* A linked card has no "Find out more" line: the arrow beside the title marks it, and the whole card is the link. */}
            <h3 className={cx(s.featureTitle, f.href && s.featureTitleLink)}>
              <span>{f.title}</span>
              {f.href && (
                <span className={s.featureGo} aria-hidden>
                  {/^https?:/.test(f.href) ? <ArrowUpRight size={20} /> : <ArrowRight size={20} />}
                </span>
              )}
            </h3>
            {f.text && <div className={s.featureText}>{typeof f.text === "string" ? <p>{f.text}</p> : f.text}</div>}
          </>
        );
        return (
          <Appear as="li" key={f.title} style={{ minWidth: 0 }}>
            {f.href ? (
              <SmartLink href={f.href} className={s.feature}>
                {inner}
              </SmartLink>
            ) : (
              <div className={s.feature}>{inner}</div>
            )}
          </Appear>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ Points */

/** Check-mark list for short facts. `columns` 1 or 2. */
export function Points({ items, columns = 1 }: { items: ReactNode[]; columns?: 1 | 2 }) {
  return (
    <Appear style={{ width: "100%" }}>
      <ul className={s.points} style={{ "--cols": columns } as CSSProperties}>
        {items.map((it, i) => (
          <li className={s.point} key={i}>
            <span className={s.pointIcon} aria-hidden>
              <Check strokeWidth={3} />
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </Appear>
  );
}

/* ------------------------------------------------------------------ Split */

/**
 * Image and text side by side. Use as a whole section (`title` renders the h2) or inside a Block (`level={3}`).
 * `reverse` puts the image on the right. `points` adds a check list, `chips` sits above the title.
 */
export function Split({
  image,
  title,
  level = 2,
  chips,
  children,
  points,
  actions,
  reverse = false,
  portrait = false,
}: {
  /** Leave out for a text-only section (a body with no photo of its own). */
  image?: Photo;
  /** Portrait image (4:5, aligned to the top), for NUSSU's explainer slides and posters. */
  portrait?: boolean;
  title?: string;
  level?: 2 | 3;
  chips?: ChipItem[];
  children?: ReactNode;
  points?: ReactNode[];
  actions?: Action[];
  reverse?: boolean;
}) {
  const H = `h${level}` as "h2" | "h3";
  return (
    <div className={cx(s.split, reverse && s.splitReverse, (points?.length ?? 0) > 4 && s.splitTall, !image && s.splitSolo)}>
      {image && (
        <Appear className={cx(s.splitMedia, portrait && s.splitPortrait)} effect="info">
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" style={image.position ? { objectPosition: image.position } : undefined} />
        </Appear>
      )}
      <Appear className={s.splitText}>
        {chips && <Chips items={chips} />}
        {title && <H className={s.h2}>{title}</H>}
        {children && <div className={s.body}>{children}</div>}
        {points && <Points items={points} />}
        <Actions items={actions} />
      </Appear>
    </div>
  );
}

/** A Split that is a section on its own (its title is the section's h2). */
export function SplitBlock(props: Parameters<typeof Split>[0] & { id?: string; tone?: "plain" | "tint"; bottom?: "default" | "none" }) {
  const { id, tone, bottom, ...rest } = props;
  return (
    <Block id={id} tone={tone} bottom={bottom}>
      <Split {...rest} />
    </Block>
  );
}

/* ------------------------------------------------------------------ Steps and Timeline */

export type StepItem = { title: string; text?: ReactNode };

/** Numbered steps (01, 02...), 3 or 4 across. */
export function Steps({ items, columns }: { items: StepItem[]; columns?: 2 | 3 | 4 }) {
  const cols = columns ?? (items.length === 4 ? 4 : Math.min(items.length, 3));
  return (
    <ol className={s.steps} style={{ "--cols": cols, "--cols-t": Math.min(cols, 2) } as CSSProperties}>
      {items.map((it, i) => (
        <Appear as="li" className={s.step} key={it.title}>
          <p className={s.stepNum} aria-hidden>
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className={s.stepTitle}>{it.title}</h3>
          {it.text && <div className={s.stepText}>{it.text}</div>}
        </Appear>
      ))}
    </ol>
  );
}

export type TimeItem = { label: string; title?: string; text?: ReactNode };

/** Rows of an orange date or label on the left and a title and text on the right, divided by 1px rules. */
export function Timeline({ items }: { items: TimeItem[] }) {
  return (
    <ol className={s.timeline}>
      {items.map((it, i) => (
        <Appear as="li" className={s.time} key={`${it.label}-${i}`}>
          <p className={s.timeLabel}>{it.label}</p>
          <div className={s.timeBody}>
            {it.title && <h3 className={s.timeTitle}>{it.title}</h3>}
            {it.text && <div className={s.timeText}>{it.text}</div>}
          </div>
        </Appear>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ Schedule */

export type ScheduleItem = {
  date: string;
  title: string;
  place?: string;
  /** Who it is for or who runs it, shown as soft chips. */
  tags?: string[];
  text?: ReactNode;
  href?: string;
  more?: string;
};
export type ScheduleGroup = { phase: string; range?: string; highlight?: boolean; items: ScheduleItem[] };

/**
 * A designed timeline: phases in order, each a chip and its date range, then the events on a vertical rail. Dates
 * sit left of the rail on desktop and above the card on phones; each card carries the title, place (map pin) and
 * tags. `highlight` phases get orange dots and an orange tint (the NUSSU events after the camps).
 */
export function Schedule({ groups }: { groups: ScheduleGroup[] }) {
  return (
    <div className={s.sched}>
      {groups.map((g) => (
        <section className={cx(s.schedGroup, g.highlight && s.schedHi)} key={g.phase} aria-label={g.phase}>
          <Appear className={s.schedPhase}>
            <span className={s.schedPhaseRange}>{g.range}</span>
            <span className={s.schedPhaseDot} aria-hidden />
            <span className={s.schedPhaseName}>
              <Chip item={{ label: g.phase, tone: g.highlight ? "orange" : "blue" }} />
            </span>
          </Appear>
          <ol className={s.schedList}>
            {g.items.map((it) => {
              const card = (
                <>
                  <h3 className={s.schedTitle}>{it.title}</h3>
                  <ul className={s.schedMeta}>
                      <li className={s.schedMetaDate}>
                        <CalendarDays aria-hidden />
                        {it.date}
                      </li>
                      {it.place && (
                        <li>
                          <MapPin aria-hidden />
                          {it.place}
                        </li>
                      )}
                      {it.tags?.map((t) => (
                        <li key={t} className={s.schedTag}>
                          {t}
                        </li>
                      ))}
                  </ul>
                  {it.text && <div className={s.schedText}>{it.text}</div>}
                  {it.href && (
                    <span className={s.schedMore}>
                      {it.more ?? "Find out more"}
                      <ArrowRight size={16} aria-hidden />
                    </span>
                  )}
                </>
              );
              return (
                <Appear as="li" className={s.schedItem} key={it.title}>
                  <p className={s.schedDate}>{it.date}</p>
                  <span className={s.schedDot} aria-hidden />
                  {it.href ? (
                    <SmartLink href={it.href} className={cx(s.schedCard, s.schedLink)}>
                      {card}
                    </SmartLink>
                  ) : (
                    <div className={s.schedCard}>{card}</div>
                  )}
                </Appear>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ PosterPanel */

/**
 * A poster or flyer in a grey panel with its message beside it: chip, title, text and numbered steps (how to
 * redeem, how to sign up), plus an optional button. Stacks on tablets and phones.
 */
export function PosterPanel({
  image,
  chip,
  title,
  children,
  steps,
  action,
}: {
  image: Photo;
  chip?: ChipItem;
  title: string;
  children?: ReactNode;
  steps?: ReactNode[];
  action?: Action;
}) {
  return (
    <Appear className={s.poster}>
      <figure className={s.posterMedia}>
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      </figure>
      <div className={s.posterText}>
        {chip && <Chip item={chip} />}
        <h3 className={s.posterTitle}>{title}</h3>
        {children && <div className={s.body}>{children}</div>}
        {steps && steps.length > 0 && (
          <ol className={s.posterSteps}>
            {steps.map((st, i) => (
              <li key={i}>
                <span className={s.posterNum} aria-hidden>
                  {i + 1}
                </span>
                <span>{st}</span>
              </li>
            ))}
          </ol>
        )}
        <Actions items={action ? [action] : undefined} />
      </div>
    </Appear>
  );
}

/* ------------------------------------------------------------------ PhotoCards */

export type CardItem = {
  title: string;
  text?: ReactNode;
  image?: Photo;
  /** Logo instead of a photo: shown contained on white. */
  logo?: { src: string; alt: string };
  chips?: ChipItem[];
  meta?: string;
  href?: string;
  more?: string;
};

/** Cards with a photo (or a logo on white), chips over the photo, meta line, title, text and an optional link. */
export function PhotoCards({ items, columns = 3, centred = false }: { items: CardItem[]; columns?: 2 | 3 | 4; centred?: boolean }) {
  return (
    <ul className={cx(s.grid, centred && s.gridCentred)} style={{ "--cols": columns, "--cols-t": Math.min(columns, 2), rowGap: 56 } as CSSProperties}>
      {items.map((c) => {
        const inner = (
          <>
            <div className={cx(s.cardMedia, !c.image && c.logo && s.cardMediaLogo)}>
              {c.image ? (
                <img src={c.image.src} alt={c.image.alt} loading="lazy" decoding="async" style={c.image.position ? { objectPosition: c.image.position } : undefined} />
              ) : c.logo ? (
                <img src={c.logo.src} alt={c.logo.alt} loading="lazy" decoding="async" />
              ) : null}
              {c.chips && <Chips className={s.cardChips} items={c.chips.map((x) => (typeof x === "string" ? { label: x, tone: "light" as const } : x))} />}
              {/* The whole card is the link: an arrow appears on the picture on hover, no "Read more" line. */}
              {c.href && (
                <span className={s.cardGo} aria-hidden>
                  {/^https?:/.test(c.href) ? <ArrowUpRight size={20} /> : <ArrowRight size={20} />}
                </span>
              )}
            </div>
            <div className={s.cardBody}>
              <h3 className={s.cardTitle}>{c.title}</h3>
              {c.text && <div className={s.cardText}>{c.text}</div>}
              {/* No "Read more" / "Open folder" line: the arrow on the picture marks the card as a link. */}
            </div>
          </>
        );
        return (
          <Appear as="li" key={c.title} style={{ minWidth: 0 }}>
            {c.href ? (
              <SmartLink href={c.href} className={s.card}>
                {inner}
              </SmartLink>
            ) : (
              <div className={s.card}>{inner}</div>
            )}
          </Appear>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ Channels */

export type ChannelKind = "instagram" | "telegram" | "email" | "web" | "phone" | "facebook" | "linkedin" | "youtube" | "tiktok" | "form";
export type ChannelItem = { kind?: ChannelKind; label: string; value: string; href: string };

const CHANNEL_ICON: Record<ChannelKind, IconType> = {
  instagram: Instagram,
  telegram: Telegram,
  email: Mail,
  web: Globe,
  phone: Phone,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
  tiktok: Tiktok,
  form: MessageSquareText,
};

/** Works out the kind of channel from its URL. */
export function channelKind(href: string): ChannelKind {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  if (/instagram\.com/.test(href)) return "instagram";
  if (/t\.me\/|telegram/.test(href)) return "telegram";
  if (/facebook\.com/.test(href)) return "facebook";
  if (/linkedin\.com/.test(href)) return "linkedin";
  if (/youtube\.com|youtu\.be/.test(href)) return "youtube";
  if (/tiktok\.com/.test(href)) return "tiktok";
  if (/forms\.|form/.test(href)) return "form";
  return "web";
}

/** Short display value for a URL: the handle, address or host. */
export function channelValue(href: string): string {
  if (href.startsWith("mailto:")) return href.slice(7);
  if (href.startsWith("tel:")) return href.slice(4);
  try {
    const u = new URL(href);
    const path = u.pathname.replace(/\/$/, "");
    if (/instagram\.com|tiktok\.com/.test(u.host) && path) return `@${path.split("/").filter(Boolean)[0].replace(/^@/, "")}`;
    if (/t\.me/.test(u.host) && path) return `t.me${path}`;
    return (u.host.replace(/^www\./, "") + (path.length < 28 ? path : "")).replace(/\/$/, "");
  } catch {
    return href;
  }
}

/** Contact cards: an icon in a blue circle, a grey label and the address or handle. Orange on hover. */
export function Channels({ items, columns = 3 }: { items: ChannelItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <ul className={s.grid} style={{ "--cols": columns, "--cols-t": Math.min(columns, 2) } as CSSProperties}>
      {items.map((c) => {
        const Icon = CHANNEL_ICON[c.kind ?? channelKind(c.href)];
        return (
          <Appear as="li" key={c.href + c.label} style={{ minWidth: 0 }}>
            <SmartLink href={c.href} className={s.channel}>
              <span className={s.channelIcon} aria-hidden>
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <span className={s.channelBody}>
                <span className={s.channelLabel}>{c.label}</span>
                <span className={s.channelValue}>{c.value}</span>
              </span>
              <ArrowUpRight className={s.channelArrow} size={20} aria-hidden />
            </SmartLink>
          </Appear>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ Callout */

/** Notice box. "alert" orange tint (urgent or important), "info" blue tint, "dark" ink. */
export function Callout({
  tone = "alert",
  icon,
  title,
  children,
  action,
}: {
  tone?: "alert" | "info" | "dark";
  icon?: IconType;
  title: string;
  children?: ReactNode;
  action?: Action;
}) {
  const Icon = icon ?? (tone === "info" ? Info : TriangleAlert);
  return (
    <Appear className={cx(s.callout, tone !== "alert" && s[`callout-${tone}`])}>
      <span className={s.calloutIcon} aria-hidden>
        <Icon size={24} strokeWidth={1.9} />
      </span>
      <div className={s.calloutBody}>
        <p className={s.calloutTitle}>{title}</p>
        {children && <div className={s.calloutText}>{children}</div>}
      </div>
      {action && (
        <div className={s.calloutAction}>
          <Button href={action.href} variant={action.variant ?? (tone === "dark" ? "light" : "solid")} arrow>
            {action.label}
          </Button>
        </div>
      )}
    </Appear>
  );
}

/* ------------------------------------------------------------------ CtaBanner */

/** Closing orange band: statement title, lead, an ink pill and an outline pill, and an optional photo on the right. */
export function CtaBanner({
  title,
  text,
  primary,
  secondary,
  image,
  bottom = "default",
}: {
  title: string;
  text?: ReactNode;
  primary: Action;
  secondary?: Action;
  image?: Photo;
  bottom?: "default" | "none";
}) {
  return (
    <Block bottom={bottom}>
      <Appear className={cx(s.cta, image && s.ctaWithImage)}>
        <div className={s.ctaText}>
          <h2 className={s.ctaTitle}>{title}</h2>
          {text && <p className={s.ctaLead}>{text}</p>}
          <div className={s.actions} style={{ paddingTop: 8 }}>
            <Button href={primary.href} variant="dark" arrow>
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="outlineDark">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
        {image && (
          <figure className={s.ctaMedia}>
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          </figure>
        )}
      </Appear>
    </Block>
  );
}

/* ------------------------------------------------------------------ RelatedCards */

export type RelatedItem = { label: string; href: string; text?: string; image?: Photo };

/**
 * Related pages as small photo cards: 4 across (2x2 on tablets, one per row on phones). A card without its own
 * text or photo takes them from content/pages.ts, so no card is ever missing a description.
 */
export function RelatedCards({ items, columns = 4 }: { items: RelatedItem[]; columns?: 3 | 4 }) {
  return (
    <ul className={s.grid} style={{ "--cols": columns, "--cols-t": 2, rowGap: 40 } as CSSProperties}>
      {items.map((item) => {
        const r = { ...item, text: item.text ?? pageInfo(item.href)?.text };
        const img = r.image ?? photoForPath(r.href);
        return (
          <Appear as="li" key={r.href} style={{ minWidth: 0 }}>
            <SmartLink href={r.href} className={s.related}>
              <span className={cx(s.relatedMedia, img.fit === "contain" && s.relatedMediaContain)}>
                <img src={img.src} alt="" loading="lazy" decoding="async" style={img.position ? { objectPosition: img.position } : undefined} />
              </span>
              <span className={s.relatedTitle}>
                {r.label}
                <ArrowRight size={20} aria-hidden />
              </span>
              {r.text && <span className={s.relatedText}>{r.text}</span>}
            </SmartLink>
          </Appear>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ LinkPills */

/** Compact external links (sources, official pages). */
export function LinkPills({ items }: { items: { label: string; href: string }[] }) {
  return (
    <Appear style={{ width: "100%" }}>
      <ul className={s.pills}>
        {items.map((l) => (
          <li key={l.href + l.label} style={{ maxWidth: "100%" }}>
            <SmartLink href={l.href} className={s.pill}>
              <span>{l.label}</span>
              {/^https?:/.test(l.href) ? <ExternalLink size={14} aria-hidden /> : <ArrowRight size={14} aria-hidden />}
            </SmartLink>
          </li>
        ))}
      </ul>
    </Appear>
  );
}

/* ------------------------------------------------------------------ LogoWall */

/** Crests and logos on white tiles, each linking to its page. */
export function LogoWall({ items, columns = 7 }: { items: { name: string; logo: string; href?: string }[]; columns?: number }) {
  return (
    <Appear style={{ width: "100%" }}>
      <ul className={s.logos} style={{ "--cols": columns } as CSSProperties}>
        {items.map((l) => {
          const inner = (
            <>
              <img src={l.logo} alt="" loading="lazy" decoding="async" />
              <span className={s.logoName}>{l.name}</span>
            </>
          );
          return (
            <li key={l.name} style={{ minWidth: 0 }}>
              {l.href ? (
                <SmartLink href={l.href} className={s.logo}>
                  {inner}
                </SmartLink>
              ) : (
                <div className={s.logo}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Appear>
  );
}

/* ------------------------------------------------------------------ Doc (legal) */

/** Numbered document sections for legal pages: the number comes from a CSS counter, so headings stay short. */
export function Doc({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ol className={s.doc}>
      {items.map((it) => (
        <Appear as="li" className={s.docItem} key={it.title}>
          <h2 className={s.docHead}>{it.title}</h2>
          <div className={s.body}>{it.body}</div>
        </Appear>
      ))}
    </ol>
  );
}

/** Rich body text in block style (paragraphs, links), for use inside a Block. */
export function BodyText({ children, className }: { children: ReactNode; className?: string }) {
  return <Appear className={cx(s.body, className)} style={{ maxWidth: 900 }}>{children}</Appear>;
}

/* ------------------------------------------------------------------ PostList */

export type PostItem = { title: string; date: string; href: string; tag?: string };

/**
 * A short list of posts: date, title and an orange tag per row, a rule between rows and an arrow that slides in on
 * hover. Dates stack above the title on phones.
 */
export function PostList({ items }: { items: PostItem[] }) {
  return (
    <Appear as="div" style={{ width: "100%" }}>
      <ul className={s.posts}>
        {items.map((it) => (
          <li key={it.href}>
            <SmartLink href={it.href} className={s.post}>
              <span className={s.postDate}>{it.date}</span>
              <span className={s.postTitle}>{it.title}</span>
              {it.tag && (
                <span className={s.postTag}>
                  <Chip item={{ label: it.tag, tone: "orange" }} />
                </span>
              )}
              <ArrowRight className={s.postArrow} size={22} aria-hidden />
            </SmartLink>
          </li>
        ))}
      </ul>
    </Appear>
  );
}

export const blockStyles = s;

/** Hero media for a body with no photo of its own: its crest, whole, on a plain panel. */
export function CrestMedia({ logo }: { logo: { src: string; alt: string } }) {
  return <img className={s.heroCrest} src={logo.src} alt={logo.alt} decoding="async" />;
}
