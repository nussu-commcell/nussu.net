import styles from "./Yih.module.css";
import { Appear } from "@/components/campus-life/Appear";
import { Location } from "./Location";
import { TeleButton } from "./TeleButton";

const ACTIVITIES = [
  {
    title: "Blueprints of the Union: The People, The Moments, Our Legacy",
    location: "NUSSU Club Room (Level 4)📍",
    text: "Step into the story of NUSSU: from its roots in student activism to its role today as the voice of all undergraduates. This history exhibit traces the milestones, faces, and defining moments that have shaped our Union through the decades.",
  },
  {
    title: "NUSSU Student Life Cell Booth",
    location: "NUSSU Computer Lab (Level 4)📍",
    text: "Get to know the heartbeat of campus life! 💙 Chat with our Student Life Cell members and discover how NUSSU brings student life to you — from Union Camp and Open House Student Village to RAG & Flag and Student Life Fair. Share what you’d love to see at future events and leave your mark on how we shape student life together.",
  },
  {
    title: "NUSSU Student Welfare Cell Booth",
    location: "NUSSU Computer Lab (Level 4)📍",
    text: "Learn how NUSSU looks out for student well-being across NUS. 💛 Hear from our Welfare Cell members about ongoing initiatives and past projects that make campus life more supportive and inclusive. Then, put your knowledge to the test in our quick trivia game and stand to win small prizes!",
  },
];

/** YIH Reopening body: Stories > Hero, plus the grey spacer above the footer. */
export function Stories() {
  return (
    <div className={styles.body}>
      <div className={styles.stories} data-section="Stories">
        <div className={styles.hero} data-section="Hero">
          <div className={styles.row}>
            <div className={styles.content} data-section="Content">
              <div className={styles.title}>
                <h1 className="p-1xrfsio">
                  NUSSU @YIH <br />
                  REOPENING
                </h1>
              </div>
              <div className={styles.dateRow}>
                <div className={styles.date}>
                  <p>15 October 11am - 6pm</p>
                </div>
                <div className={styles.yearChip}>
                  <div className={styles.yearText}>
                    <p>2025</p>
                  </div>
                </div>
              </div>
              <div className={styles.address}>
                <h6 className="p-fwu5ua">
                  Yusof Ishak House, Level 4
                  <br />
                  NUSSU Club Room
                  <br />
                  NUSSU Computer Lab
                </h6>
              </div>
              <div className={styles.dashed} />
              <div className={styles.buttons}>
                <div className={styles.btnBox}>
                  <a className={`${styles.btn} ${styles.btnSolid}`} data-section="Variant 2" href="https://osa.nus.edu.sg/yih/" target="_blank" rel="noopener">
                    <div className={styles.btnText}>
                      <p>MAIN SITE</p>
                    </div>
                  </a>
                </div>
                <TeleButton />
              </div>
            </div>
            <div className={styles.image} data-section="Image">
              <div className={styles.imgWrap}>
                <img src="/framer/e4AqMsAnK4ovrSR9fgdt9VMAM.png" alt="" width={2219} height={2400} decoding="async" />
              </div>
            </div>
          </div>

          <div className={styles.activities}>
            <div className={styles.activitiesInner}>
              <Appear className={styles.sectionName} dataSection="Section Name">
                <div className={styles.sectionTitle}>
                  <h2>Activities</h2>
                </div>
              </Appear>
              <Appear className={styles.list} y={80} threshold={0.5} transition={{ damping: 40, delay: 0, mass: 1, stiffness: 150, type: "spring" }}>
                {ACTIVITIES.map((a) => (
                  <div key={a.title} className={styles.activity}>
                    <div className={styles.activityHead}>
                      <div className={styles.activityTitle}>
                        <h3 className="p-4hdgv5">{a.title}</h3>
                      </div>
                      <Location>{a.location}</Location>
                    </div>
                    <div className={styles.desc}>
                      <p className="p-j721g8">{a.text}</p>
                    </div>
                  </div>
                ))}
              </Appear>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.welfare}>
            <div className={styles.welfareInner}>
              <div className={styles.photo} data-section="Image">
                <div className={styles.imgWrap}>
                  <img src="/framer/nmtSFiXkGhQZAC1fXjWBGhjCvmw.png" alt="" width={512} height={288} loading="lazy" decoding="async" />
                </div>
              </div>
              <div className={styles.desc}>
                <h3 className="p-4hdgv5">
                  Learn how NUSSU looks out for student well-being across NUS. <br />
                  <br />
                  💛 Hear from our Welfare Cell members about ongoing initiatives and past projects that make campus life more supportive and inclusive. Then, put your knowledge to the test in our quick trivia game and stand to win small prizes!
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
