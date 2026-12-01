import React from "react";
import styles from "./Notepad.module.css";

function Notepad({ text, isClosing, onClose, fileName }) {
  return (
    <div
      className={`${styles.card} ${isClosing ? styles.hidden : styles.visible}`}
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
          <p>{fileName}</p>
        </div>
      </div>
      <div className={styles.textArea}>{text}</div>
    </div>
  );
}

export default Notepad;
