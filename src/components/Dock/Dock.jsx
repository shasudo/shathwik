import { useState } from "react";
import styles from "./Dock.module.css";
import img1 from "../../assets/Dock/1.avif";
import img2 from "../../assets/Dock/2.avif";
import img3 from "../../assets/Dock/3.avif";
import img4 from "../../assets/Dock/4.avif";
import img5 from "../../assets/Dock/5.avif";
import img6 from "../../assets/Dock/6.avif";
import img7 from "../../assets/Dock/7.avif";
import img8 from "../../assets/Dock/8.avif";
import img9 from "../../assets/Dock/9.avif";
import img10 from "../../assets/Dock/10.avif";
import img11 from "../../assets/Dock/11.avif";
import img12 from "../../assets/Dock/12.avif";
import img13 from "../../assets/Dock/13.avif";
import img14 from "../../assets/Dock/14.avif";
import img15 from "../../assets/Dock/15.avif";
import img16 from "../../assets/Dock/16.avif";
import img17 from "../../assets/Dock/17.avif";
import img18 from "../../assets/Dock/18.png";
import img19 from "../../assets/Dock/19.avif";
import img20 from "../../assets/Dock/20.avif";
import Safari from "../Safari/Safari";
import Notepad from "../Notepad/Notepad";
import { getAboutMe, getDefaultProjectLink } from "../../config";

function Dock() {
  const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
    img13,
    img14,
    img15,
    img16,
    img17,
    img18,
    img19,
    img20,
  ];

  const [showSpotify, setShowSpotify] = useState(false);
  const [showSafari, setShowSafari] = useState(false);
  const [showNotepad, setShowNotepad] = useState(false);
  const [isSpotifyClosing, setIsSpotifyClosing] = useState(false);
  const [isSafariClosing, setIsSafariClosing] = useState(false);
  const [isNotepadClosing, setIsNotepadClosing] = useState(false);

  const closeApp = (setShow, setIsClosing) => {
    setIsClosing(true);
    setTimeout(() => {
      setShow(false);
      setIsClosing(false);
    }, 500);
  };

  function handleClick(index) {
    if (index === 17) {
      showSpotify
        ? closeApp(setShowSpotify, setIsSpotifyClosing)
        : setShowSpotify(true);
    } else if (index === 2) {
      showSafari
        ? closeApp(setShowSafari, setIsSafariClosing)
        : setShowSafari(true);
    } else if (index === 11) {
      showNotepad
        ? closeApp(setShowNotepad, setIsNotepadClosing)
        : setShowNotepad(true);
    }
  }

  const renderDockDot = (index) => {
    return index === 2 || index === 11 || index === 17 ? (
      <div className={styles.dock_dot}></div>
    ) : null;
  };

  return (
    <>
      <div className={styles.dock}>
        {images.map((image, index) => (
          <div key={index}>
            <div
              className={styles.dock_item}
              onClick={() => handleClick(index)}
            >
              <img src={image} className={styles.dock_img} />
              {renderDockDot(index)}
            </div>
            {(index === 16 || index === 17) && (
              <div className={styles.divider}></div>
            )}
          </div>
        ))}
      </div>

      {showSpotify && (
        <div
          className={`${styles.spotify_player} ${
            isSpotifyClosing ? styles.hidden : ""
          }`}
        >
          <iframe
            style={{ borderRadius: "12px" }}
            src="https://open.spotify.com/embed/playlist/37i9dQZF1E8OwL0D37eAa4?utm_source=generator"
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          ></iframe>
        </div>
      )}
      {showSafari && (
        <Safari
          url={getDefaultProjectLink()}
          isClosing={isSafariClosing}
          onClose={() => closeApp(setShowSafari, setIsSafariClosing)}
        />
      )}
      {showNotepad && (
        <Notepad
          fileName={"aboutme.txt"}
          text={getAboutMe()}
          isClosing={isNotepadClosing}
          onClose={() => closeApp(setShowNotepad, setIsNotepadClosing)}
        />
      )}
    </>
  );
}

export default Dock;
