import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Page } from "@/components/shell/Page";
import { Reveal } from "@/components/shell/Reveal";
import { pageTitle } from "@/lib/site";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: pageTitle("404"),
  robots: { index: false, follow: false },
};

/** The Framer /404 page. The menu highlights Home here, like on the Framer site. */
export default function NotFound() {
  return (
    <Page current="/" menu="five">
      <div className={styles.intro} data-section="Intro">
        <Reveal className={styles.main} data-section="Main Text">
          <div className={styles.middle} data-section="Middle Text">
            <h1 className={styles.code}>404</h1>
          </div>
          <div className={styles.bottom} data-section="Bottom Text">
            <div className={styles.message}>
              <p
                className="p-10y4s5p"
                style={
                  {
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--token-2e55662e-d6bf-4329-b432-3c735e37723b, #111)",
                  } as CSSProperties
                }
              >
                Ooops! Something went wrong. Please go back to homepage.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Page>
  );
}
