import { ArrowRight } from "lucide-react";
import { Appear } from "@/components/ds";
import { SmartLink, blockStyles } from "./Blocks";
import { photoForPath, type Photo } from "./photos";
import { pageInfo } from "@/content/pages";
import g from "./PhotoGallery.module.css";

export type GalleryPhoto = { src: string; alt: string; w: number; h: number; position?: string };

/**
 * Masonry gallery: three columns (two on tablets and phones), each photo at its own shape (kept between 4:5 and
 * 8:5 so no tile is a sliver), with the crop point of the original page. Hover zooms the photo slowly.
 */
export function PhotoGallery({ items }: { items: GalleryPhoto[] }) {
  return (
    <ul className={`${blockStyles.vars} ${g.gallery}`}>
      {items.map((p, i) => {
        const ratio = Math.min(1.6, Math.max(0.8, p.w / p.h));
        return (
          <Appear as="li" key={p.src + i} className={g.item} style={{ minWidth: 0 }}>
            <figure className={g.figure} style={{ aspectRatio: String(ratio) }}>
              <img
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                style={p.position ? { objectPosition: p.position } : undefined}
              />
            </figure>
          </Appear>
        );
      })}
    </ul>
  );
}

export type ExploreItem = { href: string; label: string; text?: string; image?: Photo };

/** Page links as photo tiles: two large tiles, then three. Text over a flat shade, arrow tile on hover. */
export function ExploreTiles({ items }: { items: ExploreItem[] }) {
  return (
    <ul className={`${blockStyles.vars} ${g.tiles}`}>
      {items.map((it, i) => {
        const img = it.image ?? photoForPath(it.href);
        const text = it.text ?? pageInfo(it.href)?.text;
        return (
          <Appear as="li" key={it.href} className={i < 2 ? g.tileWide : g.tileThird} style={{ minWidth: 0 }}>
            <SmartLink href={it.href} className={g.tile}>
              <img src={img.src} alt="" loading="lazy" decoding="async" style={img.position ? { objectPosition: img.position } : undefined} />
              <span className={g.shade} />
              <span className={g.tileBody}>
                <span className={g.tileTitle}>{it.label}</span>
                {text && <span className={g.tileText}>{text}</span>}
              </span>
              <span className={g.tileArrow} aria-hidden>
                <ArrowRight size={22} />
              </span>
            </SmartLink>
          </Appear>
        );
      })}
    </ul>
  );
}
