"use client";

import { motion } from "motion/react";
import { MENU_HOVER, v } from "./fopUtil";

const MENU_TWEEN = { duration: 0.5, ease: [0.4, 0, 0, 1] } as const;

/** The burger menu (Framer overlay): backdrop plus the sliding link sheet. */
export function FopMenu() {
  return (
    <>
    <div className="framer-L3756 framer-4P7rY framer-1exqwaw" />
    <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={MENU_TWEEN} className="framer-L3756 framer-4P7rY framer-9ihdq4" data-framer-name="Menu Wrapper">
      <div className="framer-1g9n4f9" data-framer-name="Group 9">
        <div className="framer-55lozr" data-framer-name="image 12">
          <div style={{ position: "absolute", borderRadius: "inherit", inset: "0px" }}>
            <img width="1152" height="2228" src="/framer/BJxAADhzq4eiyFt1FIh1ozbtCyc.png" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center center", objectFit: "fill" }} />
          </div>
          <div className="framer-um7m8b-container">
            <div className="framer-kdb62 framer-1vmpaik framer-v-1qr71lo" data-framer-name="Close" style={{ height: "100%" }}>
              <div className="framer-1xc0v6l" data-framer-name="Icon" data-highlight="true" tabIndex={0} style={{ transform: "rotateY(180deg)" }}>
                <div className="framer-13ip5pr" data-framer-name="Bottom" style={{ backgroundColor: "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", borderRadius: "10px", transform: "rotate(-45deg)" }} />
                <div className="framer-e95bio" data-framer-name="Top" style={{ backgroundColor: "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", borderRadius: "10px", transform: "rotate(45deg)" }} />
              </div>
            </div>
          </div>
        </div>
        <div className="framer-1fji9w8" data-framer-name="Frame 92">
          <div className="framer-1kkqnyq" data-framer-name="ORIENTATION" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
            <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "24.02px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
              {"About"}
            </p>
          </div>
          <div className="framer-1h1r3w5" data-framer-name="Frame 93">
            <motion.div className="framer-jw7nll" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-kdq7je" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-1387220220_255" />
                  </svg>
                </div>
              </div>
              <div className="framer-tf9wvi" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://osa.nus.edu.sg/about-osa/" target="_blank" rel="noopener">
                    {"NUS Office of Student Affairs"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-1y9nu15" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-u6o947" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 9" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg1092078420_254" />
                  </svg>
                </div>
              </div>
              <div className="framer-7ada5w" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://nussu.org.sg/about" target="_blank" rel="noopener">
                    {"NUS Student Union"}
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="framer-h88bgi" data-framer-name="Frame 95">
          <div className="framer-sqm7ez" data-framer-name="ORIENTATION" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
            <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "24.02px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
              {"Contact"}
            </p>
          </div>
          <div className="framer-y7ibas" data-framer-name="Frame 93">
            <motion.div className="framer-1vypn9o" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1u2quc5" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-1413959873_253" />
                  </svg>
                </div>
              </div>
              <div className="framer-cu85gx" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://www.instagram.com/nusstudentaffairs/?hl=en" target="_blank" rel="noopener">
                    {"Instagram"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-m4qsv5" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-mkpxms" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 9" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg273376027_252" />
                  </svg>
                </div>
              </div>
              <div className="framer-p2jok5" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://t.me/osagram" target="_blank" rel="noopener">
                    {"Telegram"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-dxuefu" data-framer-name="Frame 87" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1brbjpv" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-1485189054_253" />
                  </svg>
                </div>
              </div>
              <div className="framer-1to5zs9" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://www.facebook.com/p/NUS-Office-of-Student-Affairs-100066599216617/" target="_blank" rel="noopener">
                    {"Facebook"}
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="framer-1ivkeq7" data-framer-name="Frame 93">
          <div className="framer-1ot2xyb" data-framer-name="ORIENTATION" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
            <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "24.02px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
              {"Events"}
            </p>
          </div>
          <div className="framer-glte51" data-framer-name="Frame 93">
            <motion.div className="framer-uxg7hb" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1s1g267" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-454263796_253" />
                  </svg>
                </div>
              </div>
              <div className="framer-ha56o" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://osa.nus.edu.sg/event/nussu-rag-and-flag/" target="_blank" rel="noopener">
                    {"RAG & Flag"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-1vlcou4" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1oslw6i" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-1469242479_255" />
                  </svg>
                </div>
              </div>
              <div className="framer-9nxd98" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://osa.nus.edu.sg/event/supernova/" target="_blank" rel="noopener">
                    {"SUPERNOVA"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-1jy5ji8" data-framer-name="Frame 87" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-11067fn" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-1023014454_255" />
                  </svg>
                </div>
              </div>
              <div className="framer-fld6pp" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://osa.nus.edu.sg/event/student-life-fair-2024/" target="_blank" rel="noopener">
                    {"Student Life Fair"}
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="framer-101v4kk" data-framer-name="Frame 94">
          <div className="framer-1dyx3z5" data-framer-name="ORIENTATION" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
            <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "24.02px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
              {"Resources"}
            </p>
          </div>
          <div className="framer-10af59i" data-framer-name="Frame 93">
            <motion.div className="framer-v8kwvu" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1xgy3pr" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg985381025_251" />
                  </svg>
                </div>
              </div>
              <div className="framer-sbpcy0" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://map.nus.edu.sg/" target="_blank" rel="noopener">
                    {"Navigating NUS"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-1y92ae6" data-framer-name="Frame 86" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1h24uj6" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-16837796_253" />
                  </svg>
                </div>
              </div>
              <div className="framer-1u57s80" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://www.nus.edu.sg/hwb/" target="_blank" rel="noopener">
                    {"Wellness"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-qosoz0" data-framer-name="Frame 87" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-gkxzry" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg1715198613_253" />
                  </svg>
                </div>
              </div>
              <div className="framer-tp3siv" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://osa.nus.edu.sg/services-support/accessibility-support/" target="_blank" rel="noopener">
                    {"Accessibility Support"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-27c9b6" data-framer-name="Frame 88" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-pozde5" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 9" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg1966052391_252" />
                  </svg>
                </div>
              </div>
              <div className="framer-70154m" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://osa.nus.edu.sg/experience-communities/international-student-experience/" target="_blank" rel="noopener">
                    {"International Students"}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div className="framer-12mkea" data-framer-name="Frame 89" whileHover={MENU_HOVER}>
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-bddcjy" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-948207779_252" />
                  </svg>
                </div>
              </div>
              <div className="framer-1a75jh7" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://nusit.nus.edu.sg/services/software_and_os/software/software-for-student/" target="_blank" rel="noopener">
                    {"Softwares"}
                  </a>
                </p>
              </div>
            </motion.div>
            <div className="framer-1sbmev4" data-framer-name="Frame 90">
              <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-19yw6nq" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgb(0, 0, 0)", color: "rgb(0, 0, 0)" }}>
                <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
                  <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 7 10" preserveAspectRatio="none" width="100%" height="100%">
                    <use href="#svg-1253458096_253" />
                  </svg>
                </div>
              </div>
              <div className="framer-1nf5t12" data-framer-name="I am from" data-framer-component-type="RichTextContainer" style={{ justifyContent: "center" }}>
                <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "14.61px", "--framer-font-weight": "600", "--framer-text-color": "rgb(9, 79, 122)" })}>
                  <a className="framer-text framer-styles-preset-1ngx86h" data-styles-preset="d5Jbd5RBY" href="https://scale.nus.edu.sg/docs/default-source/undergraduate-programmes/advance@nus_faqs_for_web_10nov2022.pdf" target="_blank" rel="noopener">
                    {"FAQ"}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
    </>
  );
}
