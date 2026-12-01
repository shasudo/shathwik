import styles from "./Folder.module.css";
import folderImg from "../../assets/Dock/19.avif";
import Safari from "../Safari/Safari";
import { useState } from "react";

function Folder({ positionX, positionY, folderName, href }) {
  const [showSafari, setShowSafari] = useState(false);
  const [isSafariClosing, setIsSafariClosing] = useState(false);

  function handleClick() {
    if (showSafari) {
      setIsSafariClosing(true);
      setTimeout(() => {
        setShowSafari(false);
        setIsSafariClosing(false);
      }, 500);
    } else {
      setShowSafari(true);
    }
  }

  return (
    <>
      <div
        className={styles.container}
        style={{ top: positionX, left: positionY }}
      >
        <div onClick={handleClick} className={styles.clickable}>
          <img src={folderImg} className={styles.img} />
          <p className="text">{folderName}</p>
        </div>
      </div>
      {showSafari && (
        <Safari
          url={href}
          isClosing={isSafariClosing}
          onClose={() => {
            setIsSafariClosing(true);
            setTimeout(() => {
              setShowSafari(false);
              setIsSafariClosing(false);
            }, 500);
          }}
        />
      )}
    </>
  );
}

export default Folder;
