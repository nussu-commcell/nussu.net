"use client";
import styles from "./Yih.module.css";

/** Framer "Copy Component" button: an outlined link to the Telegram channel with an invisible copy-to-clipboard layer on top. */
export function TeleButton() {
  const url = "https://t.me/nussufop";
  return (
    <div className={`${styles.btnBox} ${styles.btnBoxFlex}`}>
      <a className={`${styles.btn} ${styles.btnOutline}`} data-section="Default" href={url} target="_blank" rel="noopener">
        <div className={styles.btnText}>
          <p>TELE CHANNEL</p>
        </div>
        <div className={styles.copy}>
          <button
            type="button"
            className={styles.copyButton}
            onClick={() => {
              navigator.clipboard?.writeText(url);
            }}
          />
        </div>
      </a>
    </div>
  );
}
