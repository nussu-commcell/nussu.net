import { Reveal } from "./Reveal";
import s from "./home.module.css";

const POSTS = ["DIdwOFrJoce", "DGmp5wqp78N", "DGQdLDvpfeH"];

export function FollowUs() {
  return (
    <div className={s.followUs} data-section="Follow Us">
      <div className={s.followWrapper}>
        <div className={s.trigger} id="menu-trigger-3" data-section="Menu Trigger 3" style={{ width: "100%" }} />
        <Reveal className={s.sectionName}>
          <h2 className="p-1hurup3">Follow Us</h2>
        </Reveal>
        <div className={s.embeds}>
          <Reveal className={s.embedRow} perspective={false}>
            {POSTS.map((id) => (
              <div className={s.embed} key={id}>
                <iframe
                  src={`https://www.instagram.com/p/${id}/embed/`}
                  title={`Instagram post ${id}`}
                  frameBorder={0}
                  width="100%"
                  height="100%"
                  scrolling="no"
                  loading="lazy"
                />
              </div>
            ))}
          </Reveal>
        </div>
        <div className={s.trigger} id="menu-trigger-4" data-section="Menu Trigger 4" style={{ width: "100%" }} />
      </div>
    </div>
  );
}
