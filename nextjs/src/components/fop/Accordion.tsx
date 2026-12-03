"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { v } from "./fopUtil";

const BLUE = "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))";
const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))";

function Chevron({ stroke }: { stroke: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

/** "Accordion Item 2 FOP": tap toggles Close/Open (the option list is display only, as on Framer). */
export function Accordion({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const headStyle = hover && !open ? v({ "--framer-text-color": GREY }) : undefined;
  if (open) {
    return (
    <div onClick={() => setOpen(false)} className="framer-ar8TJ framer-bsVZe framer-jDZEA framer-laa2kv framer-v-1evx6a" data-framer-name="Open" data-highlight="true" tabIndex={0} style={{ backgroundColor: "var(--token-ca0eb946-0278-4b5f-be23-d71665cd022d, rgba(17, 17, 17, 0))", width: "100%" }}>
      <motion.div className="framer-zwxol6" data-framer-name="Stroke" style={{ borderRadius: "20px" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: [0.44, 0, 0.56, 1] }}>
        <div className="framer-1nk527f" data-framer-name="Background" style={{ borderRadius: "20px" }} />
      </motion.div>
      <div className="framer-rjj17c" data-framer-name="Heading">
        <div className="framer-1jseh0j" data-framer-component-type="RichTextContainer" style={v({ "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))" })}>
          <h6 className="framer-text framer-styles-preset-mmveeq" data-styles-preset="eZ7buW80t" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>{label}</h6>
        </div>
        <div className="framer-mvwc1h-container">
          <div style={{ display: "contents" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "100%", height: "100%" }}>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>
      <motion.div className="framer-bam00t" data-border="true" data-framer-name="Description" style={v({ "--border-bottom-width": "1px", "--border-color": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-b9c8ced6-e84f-416c-9ea3-fa13d9055526, rgb(255, 231, 235))", borderRadius: "4px" })} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: [0.44, 0, 0.56, 1] }}>
        <div className="framer-1oezlek">
          <div className="framer-1sqqr6q" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"All"}
            </h6>
          </div>
          <div className="framer-1vxoamc" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"College of Design and Engineering"}
            </h6>
          </div>
          <div className="framer-tbdasf" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"Faculty of Arts and Social Sciences"}
            </h6>
          </div>
          <div className="framer-gt0xwy" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"Faculty of Dentistry"}
            </h6>
          </div>
          <div className="framer-pofxbx" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"Faculty of Law"}
            </h6>
          </div>
          <div className="framer-em4cg5" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"NUS College"}
            </h6>
          </div>
          <div className="framer-195zjuk" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"Pharmacy"}
            </h6>
          </div>
          <div className="framer-2fpleq" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"School of Business"}
            </h6>
          </div>
          <div className="framer-adyhol" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"School of Computing"}
            </h6>
          </div>
          <div className="framer-r04l8j" data-framer-component-type="RichTextContainer" style={v({ "--extracted-1w1cjl5": "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" })}>
            <h6 className="framer-text framer-styles-preset-1rx0i7s" data-styles-preset="aG9iiAPU3" style={v({ "--framer-text-color": "var(--extracted-1w1cjl5, var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122)))" })}>
              {"Yong Loo Lin School of Medicine"}
            </h6>
          </div>
        </div>
      </motion.div>
      <div className="framer-1as54wa">
        <div className="framer-15ihaky" style={{ backgroundColor: "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))" }} />
      </div>
    </div>
    );
  }
  return (
    <div onClick={() => setOpen(true)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className="framer-ar8TJ framer-bsVZe framer-jDZEA framer-laa2kv framer-v-laa2kv" data-framer-name="Close" data-highlight="true" tabIndex={0} style={{ backgroundColor: "var(--token-ca0eb946-0278-4b5f-be23-d71665cd022d, rgba(17, 17, 17, 0))", width: "100%" }}>
      <div className="framer-rjj17c" data-framer-name="Heading">
        <div className="framer-1jseh0j" data-framer-component-type="RichTextContainer" style={v({ "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", transform: "none" })}>
          <h6 className="framer-text framer-styles-preset-mmveeq" data-styles-preset="eZ7buW80t" style={headStyle}>{label}</h6>
        </div>
        <div className="framer-mvwc1h-container">
          <div style={{ display: "contents" }}>
            <Chevron stroke={hover ? GREY : BLUE} />
          </div>
        </div>
      </div>
      <div className="framer-1as54wa">
        <div className="framer-15ihaky" style={{ backgroundColor: hover ? GREY : BLUE }} />
      </div>
    </div>
  );
}
