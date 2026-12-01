import React from "react";
import styles from "./Safari.module.css";
import openImg from "../../assets/Safari/open-in-browser.svg";
import leftImg from "../../assets/Safari/left.svg";
import rightImg from "../../assets/Safari/right.svg";
import searchImg from "../../assets/Safari/search-icon.svg";

function Safari({ url, isClosing, onClose }) {
  return (
    <div
      className={`${styles.card} ${isClosing ? styles.hidden : styles.active}`}
    >
      <div className={styles.topBar}>
        <div className={styles.circles}>
          <div
            className={`${styles.circle} ${styles.red}`}
            onClick={onClose}
          ></div>
          <div className={`${styles.circle} ${styles.yellow}`}></div>
          <div className={`${styles.circle} ${styles.green}`}></div>
        </div>
        <div className={styles.browser}>
          <div className={styles.chevrons}>
            <img src={leftImg} />
            <img src={rightImg} />
          </div>
          <div className={styles.searchBar}>
            <img src={searchImg} className={styles.searchIcon} />
            {url}
          </div>
          <div className={styles.openInBrowser}>
            <a href={url} target="_blank">
              <img src={openImg} width={"50px"} />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.iframeContainer}>
        <iframe
          src={url}
          title="Browser Preview"
          className={styles.iframe}
          allow="fullscreen"
        ></iframe>
      </div>
    </div>
  );
}

export default Safari;
