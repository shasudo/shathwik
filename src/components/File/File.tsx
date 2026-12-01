import type { DesktopFileData } from "../../types";
import { useGracefulClose } from "../../hooks/useGracefulClose";
import Notepad from "../Notepad/Notepad";
import styles from "./File.module.css";

type FileProps = DesktopFileData;

export default function File({ fileName, fileImg, href, text, top, left }: FileProps) {
  const notepad = useGracefulClose(false);

  if (href) {
    return (
      <div className={styles.container} style={{ top, left }}>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={styles.link}
          aria-label={`Open ${fileName}`}
        >
          <img src={fileImg} className={styles.img} alt="" loading="lazy" />
          <span className={styles.label}>{fileName}</span>
        </a>
      </div>
    );
  }

  return (
    <>
      <div className={styles.container} style={{ top, left }}>
        <button
          type="button"
          onClick={() => (notepad.open ? notepad.requestClose() : notepad.requestOpen())}
          className={styles.link}
          aria-label={`Open ${fileName}`}
          aria-haspopup="dialog"
        >
          <img src={fileImg} className={styles.img} alt="" loading="lazy" />
          <span className={styles.label}>{fileName}</span>
        </button>
      </div>
      {notepad.open && (
        <Notepad
          fileName={fileName}
          text={text ?? ""}
          isClosing={notepad.closing}
          onClose={notepad.requestClose}
        />
      )}
    </>
  );
}
