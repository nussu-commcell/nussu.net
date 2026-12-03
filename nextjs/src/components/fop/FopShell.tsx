"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Burger } from "./Burger";
import { FopMenu } from "./FopMenu";
import { SvgTemplates } from "./SvgTemplates";
import { useSmoothScroll } from "./useSmoothScroll";
import "./fop.css";

/** The standalone /fop frame: pink page, fixed header with burger, the page body, and the menu overlay. */
export function FopShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const onToggle = () => setOpen((o) => !o);
  useSmoothScroll(1);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <div data-fop-root="" className="framer-L3756 framer-4P7rY framer-1fbs3zs" style={{ minHeight: "100vh", width: "auto" }}>
      <div className="framer-1l2alhk" data-framer-name="1">
        <div className="framer-1dvqqts">
          <div className="framer-iijhvl">
            <div className="framer-1fuo7m4-container" id="1fuo7m4">
              <Burger open={open} onToggle={onToggle} />
            </div>
          </div>
          <div className="framer-6q2x8j" data-framer-name="Adobe Express - file">
            <div style={{ position: "absolute", borderRadius: "inherit", top: "0", right: "0", bottom: "0", left: "0" }}>
              <img width="1280" height="322" src="/framer/N5NiylBGKCQckhrydw2zcYAuv4.png" alt="" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", objectPosition: "center", objectFit: "contain" }} />
            </div>
          </div>
          <div data-framer-component-type="SVG" data-framer-name="Vector" className="framer-1ke32uz" aria-hidden="true" style={{ imageRendering: "pixelated", flexShrink: "0", fill: "rgba(0,0,0,1)", color: "rgba(0,0,0,1)" }}>
            <div className="svgContainer" style={{ width: "100%", height: "100%", aspectRatio: "inherit" }}>
              <svg style={{ width: "100%", height: "100%" }} viewBox="0 0 16 16">
                <use href="#svg-708347188_377" />
              </svg>
            </div>
          </div>
        </div>
      </div>
        {children}
        <div className="framer-1n7khkl-container" />
      </div>
      <div id="overlay">
        <AnimatePresence>{open && <FopMenu />}</AnimatePresence>
      </div>
      <SvgTemplates />
    </>
  );
}
