import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "@/components/resources/cx";
import { ArrowRight } from "@/components/resources/ArrowRight";
import { LoopBar } from "@/components/resources/LoopBar";
import { Reveal } from "@/components/resources/Reveal";
import { FaqItem } from "./FaqItem";
import s from "./Freshman.module.css";

/** Freshman body, ported from the Framer SSR markup (every layer keeps its Framer class id so the CSS pastes as-is). */
export function FreshmanBody() {
  return (
    <div className={cx(s, "framer-nbLG6")} style={{ width: "100%" }}>
      <div className={cx(s, "framer-1w55544")}>
        <div className={cx(s, "framer-1jq1qgo")} data-section="Intro">
          <Reveal as="div" kind="k" className={cx(s, "framer-1r1wakj")}>
            <div className={cx(s, "framer-gyublm")}>
              <div className={cx(s, "framer-xdf2l1")}>
                <p className="p-1jkodg8" style={{"--framer-text-alignment": "center"} as CSSProperties}>
                  SINCE — Y:1949
                </p>
              </div>
            </div>
            <div className={cx(s, "framer-nm61cl")}>
              <div className={cx(s, "framer-lc6bbg")}>
                <h1 className="p-1qmdvxg" style={{"--framer-text-alignment": "center"} as CSSProperties}>
                  Freshman
                </h1>
              </div>
            </div>
            <div className={cx(s, "framer-15zgnuq")}>
              <div className={cx(s, "framer-c8pce")}>
                <p className="p-10y4s5p" style={{"--framer-text-alignment": "center", "--framer-text-color": "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))"} as CSSProperties}>
                  Welcome to NUS! Discover student life, exciting events, and all the resources you need.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal as="div" kind="k" centerX className={cx(s, "framer-185mfzl")}>
            <div className={cx(s, "framer-sioymf")}>
              <div className={cx(s, "framer-1s9jb3d")} />
              <LoopBar className={cx(s, "framer-1axtrd2")} />
            </div>
            <div className={cx(s, "framer-1g8vv53")}>
              <p className="p-custom" style={{"--font-selector": "R0Y7TWFucm9wZS1yZWd1bGFy", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "14px", "--framer-letter-spacing": "0.1em", "--framer-line-height": "120%", "--framer-text-alignment": "center", "--framer-text-color": "rgb(128, 128, 128)"} as CSSProperties}>
                SCROLL
              </p>
            </div>
          </Reveal>
        </div>
        <div className={cx(s, "framer-kpf0yf")} data-section="Stories">
          <div className={cx(s, "framer-jx0221")} data-section="Hero">
            <div className={cx(s, "framer-58ywz3-container")}>
              {/* Framer renders a draggable 3D lanyard here (react-three-fiber + physics). It is a still of that
                  scene for now: same canvas box, one image per breakpoint (see the report). */}
              <picture>
                <source media="(max-width: 809.98px)" srcSet="/framer/lanyard-card-sm.webp" />
                <source media="(max-width: 1439.98px)" srcSet="/framer/lanyard-card-md.webp" />
                <img src="/framer/lanyard-card-lg.webp" alt="" width={1680} height={952} style={{ display: "block", width: "100%", height: "100%" }} />
              </picture>
            </div>
            <div className={cx(s, "framer-1xbiinu")}>
              <div className={cx(s, "framer-ij6qp6")}>
                <div className={cx(s, "framer-1cil2mf")}>
                  <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1yZWd1bGFy", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-line-height": "1.5em", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                    NUS FOP
                  </p>
                </div>
                <div className={cx(s, "framer-1myprhd")} data-border="true">
                  <div className={cx(s, "framer-1sa9768")}>
                    <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "600", "--framer-line-height": "1.5em", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties} dir="auto">
                      2026
                    </p>
                  </div>
                </div>
              </div>
              <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                <div className={cx(s, "framer-onhaau")}>
                  <h1 className="p-1xrfsio" dir="auto">
                    Join us at NUS Freshmen Orientation Program 2026
                  </h1>
                </div>
              </div>
              <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                <div className={cx(s, "framer-onhaau")}>
                  <h1 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "42px", "--framer-font-weight": "600", "--framer-line-height": "1.1em", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                    Join us at NUS Open House Student Village!
                  </h1>
                </div>
              </div>
              <div className={cx(s, "framer-fb4thz")}>
                <h6 className="p-fwu5ua">
                  Live. Learn. Play. Find out more about how you can get the best out of an NUS education. Learn how NUS will prepare you for a lifetime of careers.
                </h6>
              </div>
              <div className={cx(s, "framer-1ga0trh")}>
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-i129fv-container")}>
                    <a href="https://orientation.nus.edu.sg/" target="_blank" rel="noopener" className={cx(s, "framer-7V99h framer-18pcua4 framer-v-18pcua4 framer-1mac0u2")} style={{backgroundColor: "var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124))", height: "100%", width: "100%", borderBottomLeftRadius: "71px", borderBottomRightRadius: "71px", borderTopLeftRadius: "71px", borderTopRightRadius: "71px"}}>
                      <div className={cx(s, "framer-1icj9n8")} style={{"--extracted-r6o4lv": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                        <p className="p-custom" style={{"--font-selector": "R0Y7R2Vpc3QgTW9uby01MDA=", "--framer-font-family": "\"Geist Mono\", monospace", "--framer-font-size": "13px", "--framer-font-weight": "500", "--framer-line-height": "1.5em", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250)))"} as CSSProperties}>
                          MAIN SITE
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-17djo36-container")}>
                    <a href="https://t.me/nussufop" className={cx(s, "framer-4JLb4 framer-17a49m1 framer-v-17a49m1 framer-1ea2ur0")} style={{"--border-bottom-width": "1px", "--border-color": "var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124))", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", height: "100%", width: "100%", borderBottomLeftRadius: "71px", borderBottomRightRadius: "71px", borderTopLeftRadius: "71px", borderTopRightRadius: "71px"} as CSSProperties} data-border="true" target="_blank" rel="noopener">
                      <div className={cx(s, "framer-15deyzc")} style={{"--extracted-r6o4lv": "var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                        <p className="p-custom" style={{"--font-selector": "R0Y7R2Vpc3QgTW9uby01MDA=", "--framer-font-family": "\"Geist Mono\", monospace", "--framer-font-size": "13px", "--framer-font-weight": "500", "--framer-line-height": "1.5em", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124)))"} as CSSProperties}>
                          TELE CHANNEL
                        </p>
                      </div>
                      <div className={cx(s, "framer-1h8u4me-container")} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={cx(s, "framer-n1rxdo")}>
            <div className={cx(s, "framer-1wml6qa")}>
              <Reveal as="div" kind="k" className={cx(s, "framer-jzaeod")}>
                <div className={cx(s, "framer-fpu7x")}>
                  <h2 className="p-custom" style={{"--font-selector": "R0Y7TWFucm9wZS01MDA=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-letter-spacing": "0.05em", "--framer-line-height": "120%", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                    Key Events
                  </h2>
                </div>
              </Reveal>
              <div className={cx(s, "framer-ej24wp")}>
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-czxvif-container")}>
                    <Link href="/work/rag-flag" className={cx(s, "framer-djkEs framer-HlxG6 framer-1kf0omq framer-v-1kf0omq framer-1b9zdur")} style={{height: "100%", width: "100%", borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px"}}>
                      <div className={cx(s, "framer-1kdv26p")}>
                        <div className={cx(s, "framer-1x7oqtk")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                            <img src="/framer/um32whgjBS0196lLS73StU8Xlc.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1024} height={683} />
                          </div>
                        </div>
                        <div className={cx(s, "framer-v4y3fw")} style={{backgroundColor: "rgba(0, 0, 0, 0.15)"}} />
                        <div className={cx(s, "framer-ov0j33")} style={{backgroundColor: "var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124))", opacity: "0"}} />
                      </div>
                      <div className={cx(s, "framer-1s1cvvh")}>
                        <div className={cx(s, "framer-4utdau")} style={{"--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", opacity: "1"} as CSSProperties}>
                          <h1 className="p-1pqa7l9">
                            {"                                            NUSSU RAG & Flag"}
                          </h1>
                        </div>
                        <div className={cx(s, "framer-1g8qat4")} style={{transform: "translateX(-50%)"}}>
                          <div className={cx(s, "framer-qoqmli")} style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                            <p className="p-custom" style={{"--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=", "--framer-font-family": "\"Space Grotesk\", \"Space Grotesk Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.02em", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"} as CSSProperties}>
                              The NUSSU RAG AND FLAG event encourages the NUS community to contribute towards improving the welfare of the needy and less privileged.
                            </p>
                          </div>
                          <div className={cx(s, "framer-1v8x1zo")} style={{backgroundColor: "rgb(255, 255, 255)", borderBottomLeftRadius: "50%", borderBottomRightRadius: "50%", borderTopLeftRadius: "50%", borderTopRightRadius: "50%"}}>
                            <div className={cx(s, "framer-gz4ax5-container")} style={{ color: "var(--token-419394a1-565d-4952-8ba3-b4f1eb92339c, #050505)" }}>
                              <ArrowRight />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-sfo5v0-container")}>
                    <Link href="/work/student-life-fair" className={cx(s, "framer-4ITd2 framer-HlxG6 framer-1ljlmn1 framer-v-1ljlmn1 framer-1boup9z")} style={{height: "100%", width: "100%", borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px"}}>
                      <div className={cx(s, "framer-odm8a5")}>
                        <div className={cx(s, "framer-1b1qu2m")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                            <img src="/framer/cOBaT1VsB34KtIXn4UPhmulwNs.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1024} height={683} />
                          </div>
                        </div>
                        <div className={cx(s, "framer-hhdohu")} style={{backgroundColor: "rgba(0, 0, 0, 0.15)"}} />
                        <div className={cx(s, "framer-30sf8a")} style={{backgroundColor: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))", opacity: "0"}} />
                      </div>
                      <div className={cx(s, "framer-1mg93z5")}>
                        <div className={cx(s, "framer-1g8s6oq")} style={{"--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", opacity: "1"} as CSSProperties}>
                          <h1 className="p-1pqa7l9">
                            {"                                        Student Life Fair"}
                          </h1>
                        </div>
                        <div className={cx(s, "framer-14kp5hi")} style={{transform: "translateX(-50%)"}}>
                          <div className={cx(s, "framer-19oe244")} style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                            <p className="p-custom" style={{"--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=", "--framer-font-family": "\"Space Grotesk\", \"Space Grotesk Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.02em", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"} as CSSProperties}>
                              SLF is the perfect opportunity for you to explore over 200 CCAs and various student groups
                            </p>
                          </div>
                          <div className={cx(s, "framer-97de48")} style={{backgroundColor: "rgb(255, 255, 255)", borderBottomLeftRadius: "50%", borderBottomRightRadius: "50%", borderTopLeftRadius: "50%", borderTopRightRadius: "50%"}}>
                            <div className={cx(s, "framer-1w2ud2d-container")} style={{ color: "var(--token-419394a1-565d-4952-8ba3-b4f1eb92339c, #050505)" }}>
                              <ArrowRight />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <Reveal as="div" kind="k" className={cx(s, "framer-amlyqc")}>
                <div className={cx(s, "framer-qoflep")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-11uh6xs")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"Hostels' Engagement Camps"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-11uh6xs")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"Hostels' Engagement Camps"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-2128t5")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 2 June to 12 June
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-2128t5")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 2 June to 12 June
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-1ek0el0")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1htlqy6")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"Faculty Club Camps & Societies and Interest Group Camps (Academic)"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1htlqy6")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"Faculty Club Camps & Societies and Interest Group Camps (Academic)"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-tqb53m")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 13 June to 6 July
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-tqb53m")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 13 June to 6 July
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-18bs3ab")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1lovuxs")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"Non-Faculty Club Camps & Societies and Interest Group Camps (Non-Academic)"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1lovuxs")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"Non-Faculty Club Camps & Societies and Interest Group Camps (Non-Academic)"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1cotgsh")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 8 July to 15 July
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1cotgsh")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 8 July to 15 July
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-1qalp63")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-dalgpr")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Orientation Week (Faculty) Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-dalgpr")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Orientation Week (Faculty) Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-dalgpr")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Orientation Week (Faculty) Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-hyb323")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "right", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 16 July to 26 July
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-hyb323")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        Between 16 July to 26 July
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-13d7b22")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1e04r31")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Orientation Week (Hostels) Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1e04r31")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Orientation Week (Hostels) Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1e04r31")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Orientation Week (Hostels) Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-tiw5bf")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties}>
                        Between 28 July to 2 August
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-tiw5bf")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties}>
                        Between 28 July to 2 August
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-2j6ef")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-3nn5ws")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Week 0: International Student Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-3nn5ws")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Week 0: International Student Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-3nn5ws")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Week 0: International Student Camps
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1oyyotg")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties}>
                        Between 3 August to 7 August
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1oyyotg")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties}>
                        Between 3 August to 7 August
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-1lvi6ko")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-ssn94o")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"NUSSU RAG & Flag"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-ssn94o")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"NUSSU RAG & Flag"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-ssn94o")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        {"NUSSU RAG & Flag"}
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1nu81vh")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties}>
                        8 August, UTown Green
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1nu81vh")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties}>
                        8 August, UTown Green
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-1n5z43s")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1vmegu1")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        NUSSU Student Life Fair
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1vmegu1")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        NUSSU Student Life Fair
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-1vmegu1")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        NUSSU Student Life Fair
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-a7tj8o")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        12, 13 August, UTown
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-a7tj8o")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        12, 13 August, UTown
                      </h2>
                    </Reveal>
                  </div>
                </div>
                <div className={cx(s, "framer-187wgxl")}>
                  <div className={cx(s, "hidden-ze94yt hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-13zj5m")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Supernova
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-13zj5m")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Supernova
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-13zj5m")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, rgb(17, 17, 17))"} as CSSProperties}>
                        Supernova
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-1mqszq")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-fqlfeq")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        14 August, UTown Green
                      </h2>
                    </Reveal>
                  </div>
                  <div className={cx(s, "hidden-ze94yt hidden-jtgwl0")} style={{display: "contents"}}>
                    <Reveal as="div" kind="a" className={cx(s, "framer-fqlfeq")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "19px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "center", "--framer-text-color": "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"} as CSSProperties} dir="auto">
                        14 August, UTown Green
                      </h2>
                    </Reveal>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
          <div className={cx(s, "framer-m77o9o")}>
            <div className={cx(s, "framer-15uwht9")}>
              <div className={cx(s, "framer-pmzlgo")} />
              <Reveal as="div" kind="k" className={cx(s, "framer-wkglog")}>
                <div className={cx(s, "framer-1t0qsfj")}>
                  <h2 className="p-1hurup3">
                    Frequently Asked Questions
                  </h2>
                </div>
              </Reveal>
              <div style={{display: "contents"}}>
                <Reveal as="div" kind="y" className={cx(s, "framer-1ryyqs1-container")}>
                  <div className={cx(s, "framer-O1fM0 framer-15o5j7y framer-v-15o5j7y")} style={{width: "100%"}}>
                    <FaqItem containerClass="framer-4w7nv2-container" question={"When are NUS FOPs held? "} answer={"Most NUS FOPs are held between June and Mid-August each year. They are usually based on campus grounds, but some activities may be carried out outside."} />
                    <FaqItem containerClass="framer-1khw5bb-container" question={"Where can Information about the various NUS FOPs be obtained?"} answer={"Every year during NUS Open Day Student Village, major NUSSU entities - i.e. NUSSU Executive Committee (EXCO), Faculty Clubs, Non-faculty clubs, Halls and Residences - will manning booths to share about their various initiatives and projects, in particular, orientation projects and camps for incoming students/freshmen. Attending NUS Open Day is a good opportunity for prospective NUS students to learn about these NUSSU FOPs as they can engage in a more personal and meaningful conversation with returning NUS students to get a first-hand account of their own freshmen experience and learn about NUS student life. General information about the various NUSSU FOPs organised by the major union entities can be obtained from the Union's website which will be regularly updated. For more detailed information about each NUSSU FOP or information about other NUS FOPs, students are advised to check the respective FOP/ FOP organising committee/club's website or Facebook pages for updates"} />
                    <FaqItem containerClass="framer-1wyoc0n-container" question={"Is it compulsory to attend NUS FOPs?"} answer={"It is not compulsory to attend NUS orientation camps, but incoming freshmen are strongly encouraged to do so as these camps grant freshmen a better opportunity to get to know their batch mates and seniors, who can provide valuable advice and insights on NUS student life and academics."} />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
