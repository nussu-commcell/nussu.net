import Link from "next/link";
import { Reveal } from "./Reveal";
import s from "./home.module.css";

type Item = { href: string; title: string; image: string; alt: string };

const ITEMS: Item[] = [
  { href: "/work/supernova", title: "SUPERNOVA ", image: "xDi3pMODivzxZ8ZFqN9jcIv1w.png", alt: "example" },
  { href: "/work/student-life-fair", title: "Student Life Fair", image: "G0k3fT6rtPqZruG1qiSPW2dxODk.png", alt: "abstract shape" },
  { href: "/work/exam-welfare-pack", title: "Exam Welfare Pack", image: "EyED9Aho2BHaF2F7397gVxZ2DFY.jpg", alt: "" },
  { href: "/work/freshman-welfare-gift", title: "Freshman Welfare Gift ", image: "Z9plf2eNI5KtqXFaSjiJAIRSU.jpg", alt: "example one" },
  { href: "/work/union-camp", title: "Union Camp", image: "MZAMRPXSYtzcG9twaPw6PTvalfw.jpg", alt: "image one" },
  {
    href: "/work/rag-flag",
    title: "Blueprints of the Union: The People, The Moments, Our Legacy",
    image: "pMHz9nWjg6Ntqka5OC3qLvkGvs.jpg",
    alt: "experimental shape one",
  },
];

function ProjectItem({ item }: { item: Item }) {
  return (
    <Reveal className={s.item}>
      <div className={s.card}>
        <Link className={s.link} href={item.href} style={{ borderRadius: 4 }}>
          <div className={s.image}>
            
            <img src={`/framer/${item.image}`} alt={item.alt} loading="lazy" decoding="async" />
            <div className={s.shade} />
          </div>
          <div className={s.content}>
            <div className={s.arrow}>
              <div className={s.arrowBox}>
                <div className={s.arrowIcon}>
                  <svg viewBox="0 0 256 256" fill="var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, #fafafa)" aria-hidden>
                    <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                  </svg>
                </div>
              </div>
            </div>
            <p className={`p-10y4s5p ${s.title}`}>{item.title}</p>
          </div>
        </Link>
      </div>
    </Reveal>
  );
}

export function KeyEvents() {
  return (
    <div className={s.keyEvents} data-section="Key Events">
      <div className={s.trigger} id="menu-trigger-1" data-section="Menu Trigger 1" />
      <div className={s.wrapper}>
        <Reveal className={s.sectionName}>
          <h2 className="p-1hurup3">Key Events</h2>
        </Reveal>
        <div className={s.grid}>
          {ITEMS.map((item) => (
            <ProjectItem key={item.href} item={item} />
          ))}
        </div>
      </div>
      <div className={s.trigger} id="menu-trigger-2" data-section="Menu Trigger 2" />
    </div>
  );
}
