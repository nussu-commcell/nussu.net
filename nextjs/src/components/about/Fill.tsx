import { IMG, type Img } from "./data";
import s from "./about.module.css";

/** Framer's fill image: an absolutely positioned wrapper that takes the radius of its parent. */
export function Fill({
  img,
  fit = "cover",
  position,
  alt = "",
  eager,
}: {
  img: Img;
  fit?: "cover" | "contain";
  position?: string;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <div className={s.fill}>
      <img
        className={s.fillImg}
        src={IMG(img.file)}
        width={img.w}
        height={img.h}
        alt={alt}
        decoding={eager ? "sync" : "async"}
        loading={eager ? undefined : "lazy"}
        style={{ objectFit: fit, objectPosition: position }}
      />
    </div>
  );
}
