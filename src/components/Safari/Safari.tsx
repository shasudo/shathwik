import { useEffect, useState } from "react";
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

const LOAD_NOTE_MS = 9000;

function SafariBody({ url, title }: { url: string; title: string }) {
  const [loading, setLoading] = useState(true);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    const later = (fn: () => void, ms: number): void => {
      timers.push(window.setTimeout(fn, ms));
    };
    later(() => setSlow(true), LOAD_NOTE_MS);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div className={styles.iframeContainer}>
      {loading && (
        <div className={styles.loading} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          <p className={styles.loadingText}>
            {slow ? "Waking up the server — free hosts can take up to a minute…" : "Loading…"}
          </p>
          {slow && (
            <a className={styles.fallbackCta} href={url} target="_blank" rel="noreferrer">
              Open in a new tab instead
            </a>
          )}
        </div>
      )}
      <iframe
        src={url}
        title={title}
        className={styles.iframe}
        loading="lazy"
        allow="fullscreen"
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}

export default function Safari({ url, title = "Browser Preview", isClosing, onClose }: SafariProps) {
  const [reloadKey, setReloadKey] = useState(0);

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
            <button
              type="button"
              className={styles.reload}
              onClick={() => setReloadKey((key) => key + 1)}
              aria-label="Reload page"
            >
              ⟳
            </button>
          </div>
          <div className={styles.openInBrowser}>
            <a href={url} target="_blank" rel="noreferrer" aria-label={`Open ${url} in a new tab`}>
              <img src={openImg} width={28} height={28} alt="" />
            </a>
          </div>
        </div>
      </div>
      <SafariBody key={`${url}-${reloadKey}`} url={url} title={title} />
    </section>
  );
}
