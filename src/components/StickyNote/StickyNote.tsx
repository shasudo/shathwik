import type { StickyNoteData } from "../../types";
import Typewriter from "../TypeWriter/Typewriter";
import styles from "./StickyNote.module.css";

type StickyNoteProps = StickyNoteData;

export default function StickyNote({
  noteColor,
  tapeRotate,
  tapeColor,
  noteRotate,
  positionX,
  positionY,
  heading,
  list,
}: StickyNoteProps) {
  return (
    <aside
      className={styles.note}
      style={{
        backgroundColor: noteColor,
        transform: noteRotate,
        top: positionX,
        left: positionY,
      }}
      aria-label={heading}
    >
      <div
        className={styles.tape}
        style={{ backgroundColor: tapeColor, transform: tapeRotate }}
        aria-hidden="true"
      />
      <h2 className={styles.heading}>
        <Typewriter
          text={heading}
          speed={150}
          style={{ fontFamily: "monospace", fontStyle: "italic" }}
        />
      </h2>
      <ul className={styles.list}>
        {list.map((item) => (
          <li key={item} className={styles.item}>
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
