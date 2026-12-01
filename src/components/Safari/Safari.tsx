import type { WindowControls } from "../../types";
import styles from "./Safari.module.css";
import openImg from "../../assets/Safari/open-in-browser.svg";
import leftImg from "../../assets/Safari/left.svg";
import rightImg from "../../assets/Safari/right.svg";
import searchImg from "../../assets/Safari/search-icon.svg";

interface SafariProps extends WindowControls {
  url: string;
  title?: string;
}

export default function Safari({ url, title = "Browser Preview", isClosing, onClose }: SafariProps) {
  return (
    <section
      className={`${styles.card} ${isClosing ? styles.hidden : styles.active}`}
      aria-label={title}
      role="dialog"
    >
      <div className={styles.topBar}>
        <div className={styles.circles} role="group" aria-label="Window controls">
          <button
            type="button"
            className={`${styles.circle} ${styles.red}`}
            onClick={onClose}
            aria-label={`Close ${title}`}
          />
          <span className={`${styles.circle} ${styles.yellow}`} aria-hidden="true" />
          <span className={`${styles.circle} ${styles.green}`} aria-hidden="true" />
        </div>
        <div className={styles.browser}>
          <div className={styles.chevrons} aria-hidden="true">
            <img src={leftImg} alt="" />
            <img src={rightImg} alt="" />
          </div>
          <div className={styles.searchBar} title={url}>
            <img src={searchImg} className={styles.searchIcon} alt="" />
            <span className={styles.url}>{url}</span>
          </div>
          <div className={styles.openInBrowser}>
            <a href={url} target="_blank" rel="noreferrer" aria-label={`Open ${url} in a new tab`}>
              <img src={openImg} width={28} height={28} alt="" />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.iframeContainer}>
        <iframe
          src={url}
          title={title}
          className={styles.iframe}
          loading="lazy"
          allow="fullscreen"
        />
      </div>
    </section>
  );
}
