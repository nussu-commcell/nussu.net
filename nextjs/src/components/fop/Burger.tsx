"use client";

import { useState } from "react";

const BLUE = "var(--token-4974cc63-f4cc-4716-8755-590f15f8c490, rgb(9, 79, 122))";
const GREY = "var(--token-0afd1640-42dc-4cc1-b5d4-5e8497504d30, rgb(128, 128, 128))";
const bar = (hover: boolean) => ({ backgroundColor: hover ? GREY : BLUE, borderRadius: 10, transition: "background-color 0.2s" });

/** "Menu Burger 2 FOP", Burger variant: grey on hover, lines slide (geometry comes from the `.hover` CSS rules). */
export function Burger({ onToggle }: { open: boolean; onToggle: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className={`framer-kdb62 framer-1vmpaik framer-v-1vmpaik${hover ? " hover" : ""}`}
      data-framer-name="Burger"
      style={{ height: "100%", width: "100%" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div
        className="framer-1xc0v6l"
        data-framer-name="Icon"
        data-highlight="true"
        tabIndex={0}
        role="button"
        aria-label="Menu"
        style={{ transform: "rotateY(180deg)" }}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onToggle();
        }}
      >
        <div className="framer-13ip5pr" data-framer-name="Bottom" style={bar(hover)} />
        <div className="framer-1mlescg" data-framer-name="Middle" style={bar(hover)} />
        <div className="framer-e95bio" data-framer-name="Top" style={bar(hover)} />
      </div>
    </div>
  );
}
