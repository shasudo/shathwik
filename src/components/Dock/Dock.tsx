import { useMemo } from "react";
import { useGracefulClose } from "../../hooks/useGracefulClose";
import { ABOUT_ME, DEFAULT_PROJECT_LINK, SPOTIFY_EMBED_URL } from "../../content";
import Safari from "../Safari/Safari";
import Notepad from "../Notepad/Notepad";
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

type DockAppId = "safari" | "notepad" | "spotify";

interface DockIcon {
  src: string;
  label: string;
  appId?: DockAppId;
}

const SAFARI_INDEX = 2;
const NOTEPAD_INDEX = 11;
const SPOTIFY_INDEX = 17;

export default function Dock() {
  const icons = useMemo<DockIcon[]>(
    () => [
      { src: img1, label: "Finder" },
      { src: img2, label: "Launchpad" },
      { src: img3, label: "Safari", appId: "safari" },
      { src: img4, label: "Messages" },
      { src: img5, label: "Mail" },
      { src: img6, label: "Maps" },
      { src: img7, label: "Photos" },
      { src: img8, label: "FaceTime" },
      { src: img9, label: "Calendar" },
      { src: img10, label: "Contacts" },
      { src: img11, label: "Reminders" },
      { src: img12, label: "Notes", appId: "notepad" },
      { src: img13, label: "Music" },
      { src: img14, label: "Podcasts" },
      { src: img15, label: "TV" },
      { src: img16, label: "App Store" },
      { src: img17, label: "System Settings" },
      { src: img18, label: "Spotify", appId: "spotify" },
      { src: img19, label: "Files" },
      { src: img20, label: "Trash" },
    ],
    [],
  );

  const safari = useGracefulClose(false);
  const notepad = useGracefulClose(false);
  const spotify = useGracefulClose(false);

  const windows: Record<DockAppId, ReturnType<typeof useGracefulClose>> = {
    safari,
    notepad,
    spotify,
  };

  const handleIconActivate = (icon: DockIcon) => {
    if (!icon.appId) return;
    const win = windows[icon.appId];
    if (win.open) {
      win.requestClose();
    } else {
      win.requestOpen();
    }
  };

  const isAppRunning = (appId?: DockAppId) =>
    appId ? windows[appId].open : false;

  return (
    <>
      <nav className={styles.dock} aria-label="Dock">
        {icons.map((icon, index) => (
          <div key={icon.label} className={styles.slot}>
            <button
              type="button"
              className={styles.item}
              onClick={() => handleIconActivate(icon)}
              aria-label={icon.label}
              aria-expanded={icon.appId ? isAppRunning(icon.appId) : undefined}
              disabled={!icon.appId}
              title={icon.label}
            >
              <img
                src={icon.src}
                className={styles.img}
                alt=""
                loading={index > 8 ? "lazy" : "eager"}
                draggable={false}
              />
              {icon.appId && (
                <span
                  className={`${styles.dot} ${isAppRunning(icon.appId) ? styles.dotActive : ""}`}
                  aria-hidden="true"
                />
              )}
            </button>
            {(index === 16 || index === SPOTIFY_INDEX) && (
              <div className={styles.divider} aria-hidden="true" />
            )}
          </div>
        ))}
      </nav>

      {spotify.open && (
        <section
          className={`${styles.spotify} ${spotify.closing ? styles.spotifyHidden : ""}`}
          aria-label="Spotify player"
          role="dialog"
        >
          <iframe
            style={{ borderRadius: "12px" }}
            src={SPOTIFY_EMBED_URL}
            width="100%"
            height="352"
            title="Spotify playlist"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </section>
      )}
      {safari.open && (
        <Safari
          url={DEFAULT_PROJECT_LINK}
          title="Featured project"
          isClosing={safari.closing}
          onClose={safari.requestClose}
        />
      )}
      {notepad.open && (
        <Notepad
          fileName="aboutme.txt"
          text={ABOUT_ME}
          isClosing={notepad.closing}
          onClose={notepad.requestClose}
        />
      )}
    </>
  );
}

export { SAFARI_INDEX, NOTEPAD_INDEX, SPOTIFY_INDEX };
