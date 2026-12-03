"use client";

import { useState } from "react";
import { v } from "./fopUtil";

/** "FOP Events Button": the filled tab and the outlined tab swap places on tap (content below does not change on Framer). */
export function EventTabs() {
  const [rag, setRag] = useState(false);
  return (
    <div className={`framer-dF1nJ framer-19oro7a ${rag ? "framer-v-12mudh5" : "framer-v-19oro7a"}`} data-framer-name={rag ? "Variant 2" : "Deselected"}>
      <div className="framer-1mcjwq4" data-border="true" style={v({ "--border-bottom-width": "2px", "--border-color": "rgb(9, 79, 122)", "--border-left-width": "2px", "--border-right-width": "2px", "--border-style": "solid", "--border-top-width": "2px", backgroundColor: "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))", borderBottomLeftRadius: "3px", borderBottomRightRadius: "3px", borderTopLeftRadius: "3px", borderTopRightRadius: "3px" })}>
        <div className="framer-1lcuopq" data-framer-name="Camps" data-framer-component-type="RichTextContainer" style={v({ justifyContent: "center", "--extracted-r6o4lv": "var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250))", "--framer-paragraph-spacing": "0px", transform: "none" })}>
          <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNzAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "700", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-2507b644-ca70-48b4-8a80-9e3124a5c985, rgb(250, 250, 250)))" })}>
            {rag ? "Rag & Flag" : "Camps"}
          </p>
        </div>
      </div>
      <div onClick={() => setRag((r) => !r)} className="framer-7mv6yv" data-border="true" data-highlight="true" tabIndex={0} style={v({ "--border-bottom-width": "2px", "--border-color": "rgb(9, 79, 122)", "--border-left-width": "2px", "--border-right-width": "2px", "--border-style": "solid", "--border-top-width": "2px", borderBottomLeftRadius: "3px", borderBottomRightRadius: "3px", borderTopLeftRadius: "3px", borderTopRightRadius: "3px" })}>
        <div className="framer-k39tmc" data-framer-name="Camps" data-framer-component-type="RichTextContainer" style={v({ justifyContent: "center", "--extracted-r6o4lv": "rgb(9, 79, 122)", "--framer-paragraph-spacing": "0px", transform: "none" })}>
          <p className="framer-text" style={v({ "--font-selector": "R0Y7UGx1cyBKYWthcnRhIFNhbnMtNjAw", "--framer-font-family": "\"Plus Jakarta Sans\", \"Plus Jakarta Sans Placeholder\", sans-serif", "--framer-font-size": "20px", "--framer-font-weight": "600", "--framer-text-color": "var(--extracted-r6o4lv, rgb(9, 79, 122))" })}>
            {rag ? "Camps" : "Rag & Flag"}
          </p>
        </div>
      </div>
    </div>
  );
}
