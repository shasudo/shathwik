import type { WindowControls } from "../../types";
import styles from "./Notepad.module.css";

interface NotepadProps extends WindowControls {
  fileName: string;
  text: string;
}

export default function Notepad({ fileName, text, isClosing, onClose }: NotepadProps) {
  return (
    <section
      className={`${styles.card} ${isClosing ? styles.hidden : styles.visible}`}
      aria-label={fileName}
      role="dialog"
    >
      <div className={styles.topBar}>
        <div className={styles.circles} role="group" aria-label="Window controls">
          <button
            type="button"
            className={`${styles.circle} ${styles.red}`}
            onClick={onClose}
            aria-label={`Close ${fileName}`}
          />
          <span className={`${styles.circle} ${styles.yellow}`} aria-hidden="true" />
          <span className={`${styles.circle} ${styles.green}`} aria-hidden="true" />
        </div>
        <div className={styles.title}>
          <p>{fileName}</p>
        </div>
      </div>
      <div className={styles.textArea}>{text}</div>
    </section>
  );
}
