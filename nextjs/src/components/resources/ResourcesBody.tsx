import Link from "next/link";
import type { CSSProperties } from "react";
import { cx } from "@/components/resources/cx";
import { ArrowRight } from "@/components/resources/ArrowRight";
import { LoopBar } from "@/components/resources/LoopBar";
import { Reveal } from "@/components/resources/Reveal";
import { posts } from "@/content/blog";
import s from "./Resources.module.css";

/** Resources body, ported from the Framer SSR markup (every layer keeps its Framer class id so the CSS pastes as-is). */
export function ResourcesBody() {
  return (
    <div className={cx(s, "framer-uH6VO")} style={{ width: "100%" }}>
      <div className={cx(s, "framer-fpvltk")}>
        <div className={cx(s, "framer-1jf5nbk")} data-section="Intro">
          <Reveal as="div" kind="k" className={cx(s, "framer-23bht9")}>
            <div className={cx(s, "framer-106caj")}>
              <div className={cx(s, "framer-1i6dpu8")}>
                <p className="p-1jkodg8" style={{"--framer-text-alignment": "center"} as CSSProperties}>
                  SINCE — Y:1949
                </p>
              </div>
            </div>
            <div className={cx(s, "framer-1e0s56i")}>
              <div className={cx(s, "framer-p04pqw")}>
                <h1 className="p-1qmdvxg" style={{"--framer-text-alignment": "center"} as CSSProperties}>
                  Resources
                </h1>
              </div>
            </div>
            <div className={cx(s, "framer-keacco")}>
              <div className={cx(s, "framer-k1tws3")}>
                <p className="p-10y4s5p" style={{"--framer-text-alignment": "center", "--framer-text-color": "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))"} as CSSProperties}>
                  Here you will find guides to help kickstart your journey in NUS and Singapore.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal as="div" kind="k" centerX className={cx(s, "framer-2lmegc")}>
            <div className={cx(s, "framer-1j4y72k")}>
              <div className={cx(s, "framer-veth9v")} />
              <LoopBar className={cx(s, "framer-l382iu")} />
            </div>
            <div className={cx(s, "framer-5trabl")}>
              <p className="p-custom" style={{"--font-selector": "R0Y7TWFucm9wZS1yZWd1bGFy", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "14px", "--framer-letter-spacing": "0.1em", "--framer-line-height": "120%", "--framer-text-alignment": "center", "--framer-text-color": "rgb(128, 128, 128)"} as CSSProperties}>
                SCROLL
              </p>
            </div>
          </Reveal>
        </div>
        <div className={cx(s, "framer-17a9uqo hidden-wknkmj")} data-section="Stories">
          <div className={cx(s, "framer-1efo9qx")}>
            <Reveal as="div" kind="k" className={cx(s, "framer-j5qwnn")}>
              <div className={cx(s, "framer-agtgp0")}>
                <h2 className="p-1hurup3" style={{"--framer-text-color": "rgb(0, 0, 0)"} as CSSProperties}>
                  NUSSU Services
                </h2>
              </div>
            </Reveal>
            <Reveal as="div" kind="y" className={cx(s, "framer-1l52ktn")}>
              <Reveal as="a" kind="y" href="https://nusu-my.sharepoint.com/:f:/r/personal/scb00175_u_nus_edu/Documents/46th%20NUSSU%20Finance/Student%20Accessible%20-%2046th%20NUSSU%20Fundings/Resilience%20Fund?csf=1&web=1&e=z11R82" className={cx(s, "framer-1o3ttjy framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                  <img src="/framer/RXr0ONrulxE4mFFubdUl2srRFAs.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2085} height={481} />
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://nusu-my.sharepoint.com/:f:/r/personal/scb00175_u_nus_edu/Documents/46th%20NUSSU%20Finance/Student%20Accessible%20-%2046th%20NUSSU%20Fundings/Space%20Credit?csf=1&web=1&e=ShKjc4" className={cx(s, "framer-19axzfm framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                  <img src="/framer/eh5visaYBpONE6CaCChL8mOZ4x4.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={904} height={197} />
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://nusu-my.sharepoint.com/:f:/r/personal/scb00175_u_nus_edu/Documents/46th%20NUSSU%20Finance/Student%20Accessible%20-%2046th%20NUSSU%20Fundings/Council%20funding?csf=1&web=1&e=mmJPpd" className={cx(s, "framer-1aydxw5 framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                  <img src="/framer/ulz1ajlgeffmi2UI0dtMTZfMN8.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2122} height={341} />
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://nusu-my.sharepoint.com/:f:/r/personal/scb00175_u_nus_edu/Documents/46th%20NUSSU%20Finance/Student%20Accessible%20-%2046th%20NUSSU%20Fundings/Students%27%20Fund?csf=1&web=1&e=iRCGVG" className={cx(s, "framer-13fjnve framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                  <img src="/framer/KyocS81SLWN52YSWDUjzXm38a8.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={1065} height={218} />
                </div>
              </Reveal>
            </Reveal>
            <Reveal as="div" kind="y" className={cx(s, "framer-fdza3l")}>
              <Reveal as="a" kind="y" href="https://forms.office.com/Pages/ResponsePage.aspx?id=Xu-lWwkxd06Fvc_rDTR-gnQf1jdn-oNNuI1ZYSNB3CpUOE40TERGUDhMTzM4NlFaWVVFNk8zTkxBMi4u" className={cx(s, "framer-17n2o3c framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                  <img src="/framer/rzvU5DrVnV8oFynwoMBUWK5c.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={1108} height={216} />
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://forms.office.com/Pages/ResponsePage.aspx?id=Xu-lWwkxd06Fvc_rDTR-giaP8yaeDYxOhjSA1KMJSsVUNldWMkFYQU5JMUZPWUZHU0o0RjZJSDVLVi4u" className={cx(s, "framer-1hcl950 framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                  <img src="/framer/RUKHxFTQWLyil475p9tI6eu2pK4.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={1338} height={220} />
                </div>
              </Reveal>
              <div className={cx(s, "hidden-413sdv")} style={{display: "contents"}}>
                <Reveal as="a" kind="y" href="https://nus.campuslabs.com/engage/submitter/form/start/663164 " className={cx(s, "framer-17f1rzd framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/DSvWlp1iPu993Uz3rmk8qRh9jkE.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2560} height={576} />
                  </div>
                </Reveal>
              </div>
              <div className={cx(s, "hidden-wknkmj hidden-1rd9xof")} style={{display: "contents"}}>
                <Reveal as="a" kind="y" href="https://nus.campuslabs.com/engage/submitter/form/start/663164 " className={cx(s, "framer-17f1rzd framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/DSvWlp1iPu993Uz3rmk8qRh9jkE.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2560} height={576} />
                  </div>
                </Reveal>
              </div>
            </Reveal>
          </div>
        </div>
        <div className={cx(s, "framer-a09x96 hidden-wknkmj")} data-section="Stories">
          <Reveal as="div" kind="k" className={cx(s, "framer-e9h348")}>
            <div className={cx(s, "framer-1mcl8ua")}>
              <h2 className="p-1hurup3">
                {"Announcements & Updates"}
              </h2>
            </div>
            <div className={cx(s, "framer-n85mgr")}>
              <div className={cx(s, "framer-1g1sp4h")}>
                {posts.map((post) => (
                  <div key={post.slug} className={cx(s, "framer-1hjgfjk")}>
                    <div style={{display: "contents"}}>
                      <div className={cx(s, "framer-1rvxqti-container")}>
                        <Link href={`/blog/${post.slug}`} className={cx(s, "framer-UAD3K framer-iBZJg framer-IQW4i framer-13iw2mv framer-v-13iw2mv framer-bd40ib")} style={{width: "100%"}}>
                          <div className={cx(s, "framer-15vrymg")}>
                            <div className={cx(s, "framer-9d5px5")}>
                              <div className={cx(s, "framer-1oyzv4a")}>
                                <div className={cx(s, "framer-hw0lsz")}>
                                  <p className="p-1jkodg8">
                                    {post.date}
                                  </p>
                                </div>
                              </div>
                              <div className={cx(s, "framer-12n3h05")}>
                                <div className={cx(s, "framer-bl1jxe")}>
                                  <h3 className="p-4hdgv5">
                                    {post.title}
                                  </h3>
                                </div>
                                <div className={cx(s, "framer-64jb3-container")}>
                                  <ArrowRight />
                                </div>
                              </div>
                            </div>
                            <div className={cx(s, "framer-ennfdx")}>
                              <div className={cx(s, "framer-gi1d7p")} style={{backgroundColor: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(195, 219, 98))", borderBottomLeftRadius: "4px", borderBottomRightRadius: "4px", borderTopLeftRadius: "4px", borderTopRightRadius: "4px"}}>
                                <div className={cx(s, "framer-1cke3nh")} style={{"--extracted-r6o4lv": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                                  <p className="p-1jkodg8" style={{"--framer-text-color": "var(--extracted-r6o4lv, var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250)))"} as CSSProperties}>
                                    {post.category}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={cx(s, "framer-1bttnoh")} style={{backgroundColor: "var(--token-53bffd67-7f50-4dcf-acfc-b8c0ff38d33d, rgb(48, 48, 48))"}} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <div className={cx(s, "framer-61xsjr")} data-section="Stories">
          <div className={cx(s, "framer-128xas6 hidden-1rd9xof hidden-413sdv")} data-section="Stories">
            <div className={cx(s, "framer-1aj72m5")}>
              <Reveal as="div" kind="y" className={cx(s, "framer-1o95ewb")}>
                <Reveal as="a" kind="y" href="https://prod-files-secure.s3.us-west-2.amazonaws.com/58192aff-311a-42ce-88ef-f7a68a1798f3/1e1c5901-1243-4df0-85db-452c7efeebd5/NUSSU_Space_Credits_Funding_Guideline_for_Students_AY2324.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466T54NBNPA%2F20250304%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20250304T154112Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQCpQ4xXvf2tC1wYhP2nc8u7uPjfZIG27xAwYupiZR7MUgIhALVe84B%2B8jhvxrxryNBHSQhFizDR0DfwDBTmW76rOYe9KogECPD%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQABoMNjM3NDIzMTgzODA1IgxMyFJAZXyBjAsC4Loq3AP9O4vY3hlOPf2xAJMb%2B1ADxdyfjmvj7EznB%2FigQh%2FvdY5hElWi27IQ4q3f8ad9zu3CUpMAqua5nk3d0TAXBMGG3cC5891Onux2mNX1zjwBaDcyqgb88PK4hkYuuhJgt4ien0G9o9T0H5M2s%2FUSzRdVR0IBr2iTgzczDWW%2BsqJaLf71zhsaQzdiQxpIQrdNmTMdKa7nSW%2BofioZ6YNI1LGptDQl%2Bojhv9Azvhx4qLYS5dmUP5SHXlIipECvQ%2Fg1rMRuhlJdHBMYLC81gWqycz5aDwLTdjlQgGaPT2hwVCB%2BJb9RDVGEZP%2FZQHOMh%2Be%2Bl6mXVB6eFJ%2BIYnT8GfWOmLDSCuOwTU4Zi6ufMvKLv8dJfl0jf6tDcoWN8vkgmFUdFyJ6wO7qCGQfxcI1mTliuvKce5SmSe95rGHJN5GCDBqV9%2Bq%2F0kCV51qH%2BNQ1dIM8X8Jgs6fi1aCPPXWbJDYbtR7NDtujtQK%2B%2F4Tqaq7qeXXLz3r%2FoXZsh1dhIQGnXSsjTcrWhNhn8W2EBB04CY7Q4wKrC4ElK%2BPZU%2B4teua5W%2FRBEY1LV2EqbG6vjRD%2F5izgsMpRiVIayj9yy2A5SBOwMXwvUQh8NVx9Oe3k4%2BHSv1VPmF29mcwQRlXCOUNRGzCxrpy%2BBjqkAdaOpdnPSDawHVw1nGYUh1ZR%2FW3bNlqDw90lAGsPLO3WigGsnNzjtgVtxwo28B1GbIo%2FQQ8w9uuoXhodaJdSUj%2BZUsl0vNb9dqRX4bl5U5mDSTJbSAl1qSjfGHt5Ky5McO9y0jPBfQ1aKm1sf5BA%2Bo7HVWSaXu7Goa%2FFxQr%2Fqzo%2FLPawfOfBbY%2FddlUcRi6CwmUZtwsuHKNHe%2FNXyZ8dOllVKufc&X-Amz-Signature=34c7e62d58323521d88e0b8f73602e1a653d28d2d77a06e8c5af29d5f64aa289&X-Amz-SignedHeaders=host&x-id=GetObject" className={cx(s, "framer-1l7wzw2 framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/ulz1ajlgeffmi2UI0dtMTZfMN8.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2122} height={341} />
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://docs.google.com/document/d/1B4dAvd36yF7W40jxqDH8W0nGDx9xMJpg/edit?usp=sharing&ouid=111471740949998547209&rtpof=true&sd=true" className={cx(s, "framer-1m3fynn framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/KyocS81SLWN52YSWDUjzXm38a8.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={1065} height={218} />
                  </div>
                </Reveal>
                <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                  <Reveal as="a" kind="y" href="https://nus.campuslabs.com/engage/submitter/form/step/1?Guid=c2a2ef5d-c03f-41e1-8371-44b436d15379" className={cx(s, "framer-jssi1k framer-1lpsokl")} target="_blank" rel="noopener">
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/DSvWlp1iPu993Uz3rmk8qRh9jkE.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2560} height={576} />
                    </div>
                  </Reveal>
                </div>
                <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                  <Reveal as="a" kind="y" href="https://nus.campuslabs.com/engage/submitter/form/step/1?Guid=c2a2ef5d-c03f-41e1-8371-44b436d15379" className={cx(s, "framer-jssi1k framer-1lpsokl")} target="_blank" rel="noopener">
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/DSvWlp1iPu993Uz3rmk8qRh9jkE.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2560} height={576} />
                    </div>
                  </Reveal>
                </div>
              </Reveal>
              <Reveal as="div" kind="y" className={cx(s, "framer-m54szu")}>
                <Reveal as="a" kind="y" href="https://forms.office.com/Pages/ResponsePage.aspx?id=Xu-lWwkxd06Fvc_rDTR-gnQf1jdn-oNNuI1ZYSNB3CpUOE40TERGUDhMTzM4NlFaWVVFNk8zTkxBMi4u" className={cx(s, "framer-1ch2rep framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/rzvU5DrVnV8oFynwoMBUWK5c.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={1108} height={216} />
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://prod-files-secure.s3.us-west-2.amazonaws.com/58192aff-311a-42ce-88ef-f7a68a1798f3/c26d1b28-a72c-44cf-b18e-71bad60cd88f/NUS_Staff_Club_Students_Resilience_Fund_Terms_and_Conditions.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667VK67B55%2F20250304%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20250304T153150Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjELf%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCsyb3mt%2BsvAbvbHHiMX4ra3KO1wrExljL7qWkMTM69BAIgaqk%2BOKjOSJl1iUG3Kts8jPbbn3CB4%2F6OnqpT0qveWUEqiAQI8P%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FARAAGgw2Mzc0MjMxODM4MDUiDMGBFPnB5Wz1Qn6O2yrcAwvHiI7BtUPc30%2FKcaFUVRekUpunAyMyweiTBufkhcxbfLZzavwePNImGQIv5rnzLZg7LJQEC7wWrYV%2FVhZemgb5l9yKF652HrnqbbYiUgc0T%2FubjtCrLcLJCjV7nVUklsoGWTi8nIA7tXqPsnw%2B%2F9aouRZ6uFvWIiYULkNTbyq6GRdpqmQE6rTWRiAgZrrcYnlgHT72rmioY1qHVU4%2BqgNdp9PkLtsJ%2B025kZPQuxQ8rEfSxgw%2FhCyBamBWTS1F%2BlwoBWNIshuLJw8OIXHljQqeqBEjMJcogoMwDjHU%2BncDZ1zgTSiW62x6TirOReUZpKv6NHBfCwVTXfmi1G2bFlgQ7eNFSBbKTBHfhG4duu1y%2Fe5OnfReftYE%2B6IjQ5CmF8Syoo4pVaFtB3uB6bqnBZjLbj0gtZY5FGkQ4ELPAScrtP3BFGBcoNdG4oCxtI4gIdky8dR3PsWlWsZBwlLUQ2M7y4z1bn0hj4MhbRLIU79YEzN6YGcWmIYeddoJ2AOaPbNHkAjfdy1Mt%2FAAYMN1Lr7cvNPNKyxfyfpOyrTApqCawAPwiqeEzJ0MmWO%2FXVwVFo8rTlRQbGIyZjP1NSFhSALR5DOFV3rPGBIcy5K5qrJ7T%2FQ8nYRmbWiqUdFGMPmtnL4GOqUBbQdEM%2F%2FslmsxLtQgRyVQ4rKb4j6RFEfQ0IXWv%2B99GT4d8NNDTCp76EKjdydXRr%2FWDoGIIhZ%2F7bHqmFzqhOHSINZem1UYD1gXoRSSNjhjHMyVRbzMJx%2FR4XFU60qkomuUJw63eB%2FIg4%2B9Vw0MtEBri%2BrKyhC7OmyMjghDiSx0G4XxdQ1BYx8niJ4woY0vzLG1bf3cMpNwIR6NgvPBuOhWBJ9JrjzJ&X-Amz-Signature=5c3d99c5205567b63e5d3e4af320eca58da4726bf34b90c19dd01cf668caa0ea&X-Amz-SignedHeaders=host&x-id=GetObject" className={cx(s, "framer-d2pfrf framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/RXr0ONrulxE4mFFubdUl2srRFAs.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={2085} height={481} />
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://nusu.sharepoint.com/sites/NUSSUnet/SitePages/Adobe-Licensing-Scheme.aspx" className={cx(s, "framer-stn0dq framer-1lpsokl")} target="_blank" rel="noopener">
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/7hBiStbYa4VyJCauAGj5E6x1RY.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain"}} width={1200} height={313} />
                  </div>
                </Reveal>
              </Reveal>
              <Reveal as="div" kind="k" className={cx(s, "framer-ih1b6f")}>
                <div className={cx(s, "framer-1swqkuw")}>
                  <h2 className="p-1hurup3" style={{"--framer-text-color": "rgb(0, 0, 0)"} as CSSProperties}>
                    NUSSU Services
                  </h2>
                </div>
              </Reveal>
            </div>
          </div>
          <div className={cx(s, "framer-1uxp8xg hidden-1rd9xof hidden-413sdv")} data-section="Stories">
            <Reveal as="div" kind="k" className={cx(s, "framer-1fw6xtu")}>
              <div className={cx(s, "framer-1a31jbb")}>
                <h2 className="p-1hurup3">
                  {"Announcements & Updates"}
                </h2>
              </div>
              <div className={cx(s, "framer-xdikdx")}>
                <div className={cx(s, "framer-1v71sxs")}>
                  {posts.map((post) => (
                    <div key={post.slug} className={cx(s, "framer-dq3iwv")}>
                      <div style={{display: "contents"}}>
                        <div className={cx(s, "framer-683a7z-container")}>
                          <Link href={`/blog/${post.slug}`} className={cx(s, "framer-UAD3K framer-iBZJg framer-IQW4i framer-13iw2mv framer-v-lnparm framer-bd40ib")} style={{width: "100%"}}>
                            <div className={cx(s, "framer-15vrymg")}>
                              <div className={cx(s, "framer-9d5px5")}>
                                <div className={cx(s, "framer-1oyzv4a")}>
                                  <div className={cx(s, "framer-hw0lsz")}>
                                    <p className="p-1jkodg8">
                                      {post.date}
                                    </p>
                                  </div>
                                </div>
                                <div className={cx(s, "framer-12n3h05")}>
                                  <div className={cx(s, "framer-bl1jxe")}>
                                    <h3 className="p-4hdgv5">
                                      {post.title}
                                    </h3>
                                  </div>
                                  <div className={cx(s, "framer-64jb3-container")}>
                                    <ArrowRight />
                                  </div>
                                </div>
                              </div>
                              <div className={cx(s, "framer-ennfdx")}>
                                <div className={cx(s, "framer-gi1d7p")} style={{backgroundColor: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(195, 219, 98))", borderBottomLeftRadius: "4px", borderBottomRightRadius: "4px", borderTopLeftRadius: "4px", borderTopRightRadius: "4px"}}>
                                  <div className={cx(s, "framer-1cke3nh")} style={{"--extracted-r6o4lv": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                                    <p className="p-custom" style={{"--font-selector": "R0Y7TWFucm9wZS01MDA=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "13px", "--framer-font-weight": "500", "--framer-letter-spacing": "0.04em", "--framer-line-height": "180%", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250)))"} as CSSProperties}>
                                      {post.category}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={cx(s, "framer-1bttnoh")} style={{backgroundColor: "var(--token-53bffd67-7f50-4dcf-acfc-b8c0ff38d33d, rgb(48, 48, 48))"}} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
          <div className={cx(s, "framer-1w9c40t")}>
            <div className={cx(s, "framer-1m89xqy hidden-1rd9xof hidden-413sdv")}>
              <Reveal as="div" kind="k" className={cx(s, "framer-1j7azqf")}>
                <div className={cx(s, "framer-8ygt1v")}>
                  <h2 className="p-1hurup3" style={{"--framer-text-color": "rgb(0, 0, 0)"} as CSSProperties}>
                    Academic Related
                  </h2>
                </div>
              </Reveal>
              <div className={cx(s, "framer-1bx3wyr")}>
                <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/docs/info/calendar/ay2024-2025.pdf" className={cx(s, "framer-17dxxoi framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-ogq83a")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/MrgSd6CcqnT7TtC9tqsbGRWaIxA.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={768} height={400} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-ogq83a")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/MrgSd6CcqnT7TtC9tqsbGRWaIxA.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={768} height={400} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "framer-1vrjnk1")}>
                    <div className={cx(s, "framer-dbp2fq")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                        Academic Calendar
                      </h2>
                    </div>
                    <div className={cx(s, "framer-fhs3ll")}>
                      <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                        Two semesters and a special term. Standard calendar for most schools.
                      </h3>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/academic-activities/examination" className={cx(s, "framer-ll3je8 framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-tx5e6g")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/xqPSnnM1RyqBtPjPjC444zVCM8.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1126} height={318} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-tx5e6g")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/xqPSnnM1RyqBtPjPjC444zVCM8.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1126} height={318} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "framer-l5i7ox")}>
                    <div className={cx(s, "framer-9o4asd")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                        Examination Information
                      </h2>
                    </div>
                    <div className={cx(s, "framer-79z4za")}>
                      <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                        Students are responsible for checking their own examination time-table
                      </h3>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://nus.edu.sg/nuslibraries" className={cx(s, "framer-m6zxo framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-1ei9uax")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/JEoYrZZ8xoovveoHrt9zQUOFdhU.webp" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1200} height={675} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-1ei9uax")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/JEoYrZZ8xoovveoHrt9zQUOFdhU.webp" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1200} height={675} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "framer-1yn71rc")}>
                    <div className={cx(s, "framer-105weyv")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                        NUS Libraries
                      </h2>
                    </div>
                    <div className={cx(s, "framer-vnpzy8")}>
                      <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                        Eight libraries, six of which are located at Kent Ridge
                      </h3>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/administrative-policies-procedures/undergraduate/leave-of-absence" className={cx(s, "framer-ss2rg1 framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-1i95whc")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/nBasVwQatsXnMlrtuLsIcXY9EC4.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={800} height={400} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-1i95whc")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/nBasVwQatsXnMlrtuLsIcXY9EC4.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={800} height={400} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "framer-w86rsp")}>
                    <div className={cx(s, "framer-uu5uhs")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                        Leave of Absence
                      </h2>
                    </div>
                    <div className={cx(s, "framer-1v74gz")}>
                      <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                        Deadline for the application will be the last day of Recess Week
                      </h3>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/administrative-policies-procedures/graduate/student-feedback" className={cx(s, "framer-yd7o4a framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-18635ns")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/3GUdLMn07uSe2pxyIeV854Mw3UA.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={2048} height={1535} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-18635ns")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/3GUdLMn07uSe2pxyIeV854Mw3UA.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={2048} height={1535} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "framer-1n4pxdh")}>
                    <div className={cx(s, "framer-12o0rip")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                        Student Feedback
                      </h2>
                    </div>
                    <div className={cx(s, "framer-183ular")}>
                      <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                        Conducted two weeks before the start of each Semester Examination
                      </h3>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/student-records/degree-verification" className={cx(s, "framer-9ttkj7 framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "hidden-wknkmj")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-1o20e7k")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/hpm7CCIsKgcruCzCWDmRagIszQ4.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1350} height={900} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "hidden-1rd9xof hidden-413sdv")} style={{display: "contents"}}>
                    <div className={cx(s, "framer-1o20e7k")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/hpm7CCIsKgcruCzCWDmRagIszQ4.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1350} height={900} />
                      </div>
                    </div>
                  </div>
                  <div className={cx(s, "framer-1fgpcyj")}>
                    <div className={cx(s, "framer-1n1gzkh")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                        Degree Verification
                      </h2>
                    </div>
                    <div className={cx(s, "framer-oyo5mf")}>
                      <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                        {"Self-verifiable electronic (e-) "}
                        <em>
                          degree
                        </em>
                        {" scrolls/"}
                        <em>
                          graduate
                        </em>
                        {" diplomas"}
                      </h3>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
            <Reveal as="div" kind="k" className={cx(s, "framer-ms69t")}>
              <div className={cx(s, "framer-dl2ynu")}>
                <h2 className="p-1hurup3" style={{"--framer-text-color": "rgb(0, 0, 0)"} as CSSProperties}>
                  {"Financial Matters "}
                </h2>
              </div>
            </Reveal>
            <div style={{display: "contents"}}>
              <div className={cx(s, "framer-ahwe32-container")}>
                <div className={cx(s, "framer-7AJ8B framer-15lpx9p framer-v-15lpx9p")} style={{height: "100%", width: "100%"}}>
                  <div className={cx(s, "framer-1blcf2g-container")}>
                    <a href="https://www.nus.edu.sg/oam/financial-aid" className={cx(s, "framer-djkEs framer-HlxG6 framer-1kf0omq framer-v-1kf0omq framer-1b9zdur")} style={{height: "100%", width: "100%", borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px"}} target="_blank" rel="noopener">
                      <div className={cx(s, "framer-1kdv26p")}>
                        <div className={cx(s, "framer-1x7oqtk")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                            <img src="/framer/kv04t8HGmv9SB7hTfOFuazvIKA.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1500} height={1000} />
                          </div>
                        </div>
                        <div className={cx(s, "framer-v4y3fw")} style={{backgroundColor: "rgba(0, 0, 0, 0.15)"}} />
                        <div className={cx(s, "framer-ov0j33")} style={{backgroundColor: "var(--token-344c1d07-4a95-4174-b644-c53d4db8840d, rgb(0, 61, 124))"}} />
                      </div>
                      <div className={cx(s, "framer-1s1cvvh")}>
                        <div className={cx(s, "framer-4utdau")} style={{"--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", opacity: "1"} as CSSProperties}>
                          <h1 className="p-1pqa7l9">
                            Financial Aid
                          </h1>
                        </div>
                        <div className={cx(s, "framer-1g8qat4")}>
                          <div className={cx(s, "framer-qoqmli")} style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                            <p className={`p-custom ${s.textDefault}`} style={{"--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=", "--framer-font-family": "\"Space Grotesk\", \"Space Grotesk Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.02em", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"} as CSSProperties}>
                              Help supplement your undergraduate study and living expenses
                            </p>
                            <p className={`p-custom ${s.textHover}`} style={{"--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=", "--framer-font-family": "\"Space Grotesk\", \"Space Grotesk Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.02em", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"} as CSSProperties}>
                              Supplement your study and living expenses
                            </p>
                          </div>
                          <div className={cx(s, "framer-1v8x1zo")} style={{backgroundColor: "rgb(255, 255, 255)", borderBottomLeftRadius: "50%", borderBottomRightRadius: "50%", borderTopLeftRadius: "50%", borderTopRightRadius: "50%"}}>
                            <div className={cx(s, "framer-gz4ax5-container")} style={{ color: "var(--token-419394a1-565d-4952-8ba3-b4f1eb92339c, #050505)" }}>
                              <ArrowRight />
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className={cx(s, "framer-g73zgr-container")}>
                    <a href="https://www.nus.edu.sg/oam/scholarships" className={cx(s, "framer-4ITd2 framer-HlxG6 framer-1ljlmn1 framer-v-1ljlmn1 framer-1boup9z")} style={{height: "100%", width: "100%", borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px", borderTopLeftRadius: "12px", borderTopRightRadius: "12px"}} target="_blank" rel="noopener">
                      <div className={cx(s, "framer-odm8a5")}>
                        <div className={cx(s, "framer-1b1qu2m")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                            <img src="/framer/KZfpElInJoPJPptpwy0l3Hbfk.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1500} height={1000} />
                          </div>
                        </div>
                        <div className={cx(s, "framer-hhdohu")} style={{backgroundColor: "rgba(0, 0, 0, 0.15)"}} />
                        <div className={cx(s, "framer-30sf8a")} style={{backgroundColor: "var(--token-7b3bf30e-65f7-4cb4-ba22-c3ecbe3743d5, rgb(239, 123, 0))"}} />
                      </div>
                      <div className={cx(s, "framer-1mg93z5")}>
                        <div className={cx(s, "framer-1g8s6oq")} style={{"--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", opacity: "1"} as CSSProperties}>
                          <h1 className="p-1pqa7l9">
                            Scholarships
                          </h1>
                        </div>
                        <div className={cx(s, "framer-14kp5hi")}>
                          <div className={cx(s, "framer-19oe244")} style={{"--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline"} as CSSProperties}>
                            <p className={`p-custom ${s.textDefault}`} style={{"--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=", "--framer-font-family": "\"Space Grotesk\", \"Space Grotesk Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.02em", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"} as CSSProperties}>
                              Recognition of outstanding academic achievements, leadership qualities, and talents
                            </p>
                            <p className={`p-custom ${s.textHover}`} style={{"--font-selector": "R0Y7U3BhY2UgR3JvdGVzay01MDA=", "--framer-font-family": "\"Space Grotesk\", \"Space Grotesk Placeholder\", sans-serif", "--framer-font-size": "18px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.02em", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"} as CSSProperties}>
                              Recognition of outstanding students
                            </p>
                          </div>
                          <div className={cx(s, "framer-97de48")} style={{backgroundColor: "rgb(255, 255, 255)", borderBottomLeftRadius: "50%", borderBottomRightRadius: "50%", borderTopLeftRadius: "50%", borderTopRightRadius: "50%"}}>
                            <div className={cx(s, "framer-1w2ud2d-container")} style={{ color: "var(--token-419394a1-565d-4952-8ba3-b4f1eb92339c, #050505)" }}>
                              <ArrowRight />
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={cx(s, "framer-1mmhh4s hidden-wknkmj")} data-section="Stories">
          <div className={cx(s, "framer-1akug2y")}>
            <Reveal as="div" kind="k" className={cx(s, "framer-zj6ut0")}>
              <div className={cx(s, "framer-eo9u04")}>
                <h2 className="p-1hurup3" style={{"--framer-text-color": "rgb(0, 0, 0)"} as CSSProperties}>
                  Academic Related
                </h2>
              </div>
            </Reveal>
            <div className={cx(s, "framer-bmujqp")}>
              <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/docs/info/calendar/ay2024-2025.pdf" className={cx(s, "framer-1zcm98 framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-uzexdv")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/MrgSd6CcqnT7TtC9tqsbGRWaIxA.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={768} height={400} />
                    </div>
                  </div>
                </div>
                <div className={cx(s, "framer-wcfurx")}>
                  <div className={cx(s, "framer-1hcbggc")}>
                    <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                      Academic Calendar
                    </h2>
                  </div>
                  <div className={cx(s, "framer-8hcp7w")}>
                    <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                      Two semesters and a special term. Standard calendar for most schools.
                    </h3>
                  </div>
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/academic-activities/examination" className={cx(s, "framer-1vetpme framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-1pi54om")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/xqPSnnM1RyqBtPjPjC444zVCM8.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1126} height={318} />
                    </div>
                  </div>
                </div>
                <div className={cx(s, "framer-1cvy1wo")}>
                  <div className={cx(s, "framer-1dtogoc")}>
                    <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                      Examination Information
                    </h2>
                  </div>
                  <div className={cx(s, "framer-umysi9")}>
                    <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                      Students are responsible for checking their own examination time-table
                    </h3>
                  </div>
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://nus.edu.sg/nuslibraries" className={cx(s, "framer-uxo2o4 framer-1lpsokl")} target="_blank" rel="noopener">
                <div className={cx(s, "framer-1jphxvz")}>
                  <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                    <img src="/framer/JEoYrZZ8xoovveoHrt9zQUOFdhU.webp" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1200} height={675} />
                  </div>
                </div>
                <div className={cx(s, "framer-aieze")}>
                  <div className={cx(s, "framer-1ty2nui")}>
                    <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                      NUS Libraries
                    </h2>
                  </div>
                  <div className={cx(s, "framer-19usqjk")}>
                    <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                      Eight libraries, six of which are located at Kent Ridge
                    </h3>
                  </div>
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/administrative-policies-procedures/undergraduate/leave-of-absence" className={cx(s, "framer-7ld44f framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-utrzzo")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/nBasVwQatsXnMlrtuLsIcXY9EC4.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={800} height={400} />
                    </div>
                  </div>
                </div>
                <div className={cx(s, "framer-e89c5e")}>
                  <div className={cx(s, "framer-18zpzl1")}>
                    <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                      Leave of Absence
                    </h2>
                  </div>
                  <div className={cx(s, "framer-k1s5f9")}>
                    <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                      Deadline for the application will be the last day of Recess Week
                    </h3>
                  </div>
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/administrative-policies-procedures/graduate/student-feedback" className={cx(s, "framer-flvo21 framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-1i56ra9")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/3GUdLMn07uSe2pxyIeV854Mw3UA.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={2048} height={1535} />
                    </div>
                  </div>
                </div>
                <div className={cx(s, "framer-1pxo4q3")}>
                  <div className={cx(s, "framer-7mumld")}>
                    <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                      Student Feedback
                    </h2>
                  </div>
                  <div className={cx(s, "framer-1yttjdw")}>
                    <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                      Conducted two weeks before the start of each Semester Examination
                    </h3>
                  </div>
                </div>
              </Reveal>
              <Reveal as="a" kind="y" href="https://www.nus.edu.sg/registrar/student-records/degree-verification" className={cx(s, "framer-1eceyfs framer-1lpsokl")} target="_blank" rel="noopener">
                <div style={{display: "contents"}}>
                  <div className={cx(s, "framer-dbrh8")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/hpm7CCIsKgcruCzCWDmRagIszQ4.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1350} height={900} />
                    </div>
                  </div>
                </div>
                <div className={cx(s, "framer-y1i34h")}>
                  <div className={cx(s, "framer-34u8q")}>
                    <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.8px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(51, 51, 51)"} as CSSProperties}>
                      Degree Verification
                    </h2>
                  </div>
                  <div className={cx(s, "framer-h32eho")}>
                    <h3 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.5px", "--framer-line-height": "1.4em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-1021654d-251a-4750-952b-de3f7005260e, rgb(136, 136, 136))"} as CSSProperties}>
                      {"Self-verifiable electronic (e-) "}
                      <em>
                        degree
                      </em>
                      {" scrolls/"}
                      <em>
                        graduate
                      </em>
                      {" diplomas"}
                    </h3>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
        <div className={cx(s, "framer-3iwto9")} data-section="Stories">
          <div className={cx(s, "framer-cb1bkz")}>
            <Reveal as="div" kind="k" className={cx(s, "framer-1tngas1")}>
              <div className={cx(s, "framer-xw98zc")}>
                <h2 className="p-1hurup3" style={{"--framer-text-color": "rgb(0, 0, 0)"} as CSSProperties}>
                  Wellbeing Resources
                </h2>
              </div>
            </Reveal>
            <Reveal as="div" kind="y" className={cx(s, "framer-8455g3")}>
              <div className={cx(s, "framer-1x5c5vn")}>
                <Reveal as="a" kind="y" href="https://www.nus.edu.sg/uhc/billing-insurance/student-insurance" className={cx(s, "framer-16y2xj framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "framer-1htmwy9")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/qrKetl7cu9Zf8Y9rNm5KMdjVG8k.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={512} height={512} />
                    </div>
                  </div>
                  <div className={cx(s, "framer-t3bbxw")}>
                    <div className={cx(s, "framer-3gpzbi")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-b9c3c957-2c66-49c4-9732-fa196fddac20, rgb(0, 17, 34))"} as CSSProperties}>
                        Student Insurance
                      </h2>
                    </div>
                    <div className={cx(s, "framer-kqsikg hidden-413sdv hidden-wknkmj")}>
                      <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-line-height": "1.6em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(102, 102, 102)"} as CSSProperties}>
                        Medical and personal accident insurance coverage
                      </p>
                    </div>
                    <div style={{display: "contents"}}>
                      <div className={cx(s, "framer-87yn9")}>
                        <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0", backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')"}} />
                      </div>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://nus.edu.sg/hwb/ucs/" className={cx(s, "framer-e6dh2j framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "framer-12oteo5")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/s98ww1UsQKYShgQwE4NXwfoIu9g.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1675} height={945} />
                    </div>
                  </div>
                  <div className={cx(s, "framer-1typv1w")}>
                    <div className={cx(s, "framer-s6oudt")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-b9c3c957-2c66-49c4-9732-fa196fddac20, rgb(0, 17, 34))"} as CSSProperties}>
                        Counselling Services
                      </h2>
                    </div>
                    <div className={cx(s, "framer-f03pxb hidden-413sdv hidden-wknkmj")}>
                      <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-line-height": "1.6em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(102, 102, 102)"} as CSSProperties}>
                        Approach UCS with any personal goals or concerns
                      </p>
                    </div>
                    <div style={{display: "contents"}}>
                      <div className={cx(s, "framer-z5bjiv")}>
                        <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0", backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')"}} />
                      </div>
                    </div>
                  </div>
                </Reveal>
                <Reveal as="a" kind="y" href="https://nus.edu.sg/hwb/resource/students/" className={cx(s, "framer-18ibm42 framer-1lpsokl")} target="_blank" rel="noopener">
                  <div className={cx(s, "framer-5x5roz")}>
                    <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                      <img src="/framer/a2AmFmaxY7EajstLACFHjJEnJdg.webp" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={568} height={454} />
                    </div>
                  </div>
                  <div className={cx(s, "framer-tazwsy")}>
                    <div className={cx(s, "framer-1q8zn9c")}>
                      <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-b9c3c957-2c66-49c4-9732-fa196fddac20, rgb(0, 17, 34))"} as CSSProperties}>
                        External Resources
                      </h2>
                    </div>
                    <div className={cx(s, "framer-10tp6i7 hidden-413sdv hidden-wknkmj")}>
                      <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-line-height": "1.6em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(102, 102, 102)"} as CSSProperties}>
                        External resources for students, libraries, and research
                      </p>
                    </div>
                    <div style={{display: "contents"}}>
                      <div className={cx(s, "framer-1celbdr")}>
                        <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0", backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')"}} />
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
              <div className={cx(s, "framer-114u6xj")}>
                <div className={cx(s, "framer-1dfd49u")}>
                  <Reveal as="a" kind="y" href="https://nus.edu.sg/hwb/book-an-appointment/" className={cx(s, "framer-d0hxv framer-1lpsokl")} target="_blank" rel="noopener">
                    <div className={cx(s, "framer-1hw2o09")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/xhK7iAlco97uMlaMBXVzVTY6N70.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={709} height={532} />
                      </div>
                    </div>
                    <div className={cx(s, "framer-1spx0u1")}>
                      <div className={cx(s, "framer-ub3why")}>
                        <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-b9c3c957-2c66-49c4-9732-fa196fddac20, rgb(0, 17, 34))"} as CSSProperties}>
                          {"UHC Appointment "}
                        </h2>
                      </div>
                      <div className={cx(s, "framer-ede67d hidden-413sdv hidden-wknkmj")}>
                        <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-line-height": "1.6em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(102, 102, 102)"} as CSSProperties}>
                          Specialist consultations scheduled by-appointments
                        </p>
                      </div>
                      <div style={{display: "contents"}}>
                        <div className={cx(s, "framer-1bfjmdr")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0", backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')"}} />
                        </div>
                      </div>
                    </div>
                  </Reveal>
                  <Reveal as="a" kind="y" href="https://care.nus.edu.sg/" className={cx(s, "framer-1lm2u1e framer-1lpsokl")} target="_blank" rel="noopener">
                    <div className={cx(s, "framer-6c4bb7")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/6NJ2N1FqBR8Mh2gXr5DUZRVFXM.png" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1118} height={707} />
                      </div>
                    </div>
                    <div className={cx(s, "framer-wnbwa1")}>
                      <div className={cx(s, "framer-k8r2c")}>
                        <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-b9c3c957-2c66-49c4-9732-fa196fddac20, rgb(0, 17, 34))"} as CSSProperties}>
                          NUS Care Unit
                        </h2>
                      </div>
                      <div className={cx(s, "framer-q3kjun hidden-413sdv hidden-wknkmj")}>
                        <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-line-height": "1.6em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(102, 102, 102)"} as CSSProperties}>
                          Reach out for support for sexual misconduct of any kind.
                        </p>
                      </div>
                      <div style={{display: "contents"}}>
                        <div className={cx(s, "framer-1fi4c8s")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0", backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')"}} />
                        </div>
                      </div>
                    </div>
                  </Reveal>
                  <Reveal as="a" kind="y" href="https://www.nus.edu.sg/uhc/contact-us" className={cx(s, "framer-oex2xs framer-1lpsokl")} target="_blank" rel="noopener">
                    <div className={cx(s, "framer-nqnf1z")}>
                      <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0"}}>
                        <img src="/framer/pPxTZVbWRa9TfpaMrrtslzh0.jpg" alt="" style={{display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "cover"}} width={1024} height={683} />
                      </div>
                    </div>
                    <div className={cx(s, "framer-1sxmwag")}>
                      <div className={cx(s, "framer-kxz5ks")}>
                        <h2 className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1zZW1pYm9sZA==", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-size": "24px", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.7px", "--framer-line-height": "1.5em", "--framer-text-alignment": "left", "--framer-text-color": "var(--token-b9c3c957-2c66-49c4-9732-fa196fddac20, rgb(0, 17, 34))"} as CSSProperties}>
                          {"NUS Hotlines "}
                        </h2>
                      </div>
                      <div className={cx(s, "framer-iz8x23 hidden-413sdv hidden-wknkmj")}>
                        <p className="p-custom" style={{"--font-selector": "RlM7TWFucm9wZS1tZWRpdW0=", "--framer-font-family": "\"Manrope\", \"Manrope Placeholder\", sans-serif", "--framer-font-weight": "500", "--framer-line-height": "1.6em", "--framer-text-alignment": "left", "--framer-text-color": "rgb(102, 102, 102)"} as CSSProperties}>
                          If you are in immediate danger, call +65 6874 1616
                        </p>
                      </div>
                      <div style={{display: "contents"}}>
                        <div className={cx(s, "framer-18ds3vh")}>
                          <div style={{position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0", backgroundRepeat: "repeat", backgroundPosition: "left top", backgroundSize: "64px auto", backgroundImage: "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')"}} />
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
