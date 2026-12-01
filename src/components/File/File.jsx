import styles from "./File.module.css";
import Notepad from "../Notepad/Notepad";
import { useState } from "react";

function File({
  positionX,
  positionY,
  fileName,
  fileImg,
  haveHref,
  href,
  text,
}) {
  const [showNotepad, setShowNotepad] = useState(false);
  const [isNotepadClosing, setIsNotepadClosing] = useState(false);

  function handleClick() {
    if (showNotepad) {
      setIsNotepadClosing(true);
      setTimeout(() => {
        setShowNotepad(false);
        setIsNotepadClosing(false);
      }, 500);
    } else {
      setShowNotepad(true);
    }
  }

  if (!haveHref)
    return (
      <>
        <div
          className={styles.container}
          style={{ top: positionX, left: positionY }}
        >
          <a onClick={handleClick}>
            <img src={fileImg} className={styles.img} />
            <p className="text">{fileName}</p>
          </a>
        </div>
        {showNotepad && (
          <Notepad
            fileName={fileName}
            text={text}
            isClosing={isNotepadClosing}
            onClose={() => {
              setIsNotepadClosing(true);
              setTimeout(() => {
                setShowNotepad(false);
                setIsNotepadClosing(false);
              }, 500);
            }}
          />
        )}
      </>
    );
  return (
    <>
      <div
        className={styles.container}
        style={{ top: positionX, left: positionY }}
      >
        <a href={href} target="_blank">
          <img src={fileImg} className={styles.img} />
          <p className="text">{fileName}</p>
        </a>
      </div>
    </>
  );
}

export default File;
