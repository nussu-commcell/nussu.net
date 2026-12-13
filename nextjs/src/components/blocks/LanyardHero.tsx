import type { ReactNode } from "react";
import { Appear, Button } from "@/components/ds";
import { Lanyard } from "@/components/freshman/Lanyard";
import { blockStyles as s } from "./Blocks";
import l from "./LanyardHero.module.css";
import type { Action } from "./Blocks";

/**
 * Hero where the lanyard hangs on the page itself: no box, no tile, a transparent canvas laid over the page
 * ground. The band comes down from the top edge of the hero beside the text on desktop; on tablets and phones the
 * text comes first and the lanyard hangs in its own open area below it.
 */
export function LanyardHero({
  eyebrow,
  title,
  lead,
  actions,
  actionsSlot,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  actions?: Action[];
  /** Buttons chosen on the client (an A/B test); used in place of `actions`. */
  actionsSlot?: ReactNode;
  breadcrumbs?: ReactNode;
}) {
  return (
    <header className={`${s.vars} ${l.hero}`} data-section="Hero">
      <div className={l.wrap}>
        {breadcrumbs}
        <Appear className={`${s.heroText} ${l.text}`}>
          {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
          <h1 className={s.h1} style={{ "--h1": "104px", "--h1-t": "80px", "--h1-p": "48px" } as React.CSSProperties}>
            {title}
          </h1>
          {lead && <p className={s.lead}>{lead}</p>}
          {actionsSlot ? (
            <div className={s.heroActions}>{actionsSlot}</div>
          ) : (
            actions &&
            actions.length > 0 && (
            <div className={s.heroActions}>
              {actions.map((a) => (
                <Button key={a.href} href={a.href} variant={a.variant ?? "solid"}>
                  {a.label}
                </Button>
              ))}
            </div>
            )
          )}
        </Appear>
        <div className={l.free} aria-label="Draggable NUS student card on a lanyard">
          <Lanyard free />
        </div>
      </div>
    </header>
  );
}
