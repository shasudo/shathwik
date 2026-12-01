import { useMemo } from "react";
import { useNow } from "../../hooks/useNow";
import { EMAIL, RESUME_LINK } from "../../content";
import aboutLogo from "../../assets/Navbar/image.png";
import batteryLogo from "../../assets/Navbar/battery.png";
import wifiLogo from "../../assets/Navbar/wifi.png";
import searchLogo from "../../assets/Navbar/search.png";
import headphonesLogo from "../../assets/Navbar/headphones.png";
import styles from "./Navbar.module.css";

const STATUS_ICONS = [
  { src: batteryLogo, alt: "Battery" },
  { src: wifiLogo, alt: "Wi-Fi" },
  { src: searchLogo, alt: "Search" },
  { src: headphonesLogo, alt: "Audio" },
] as const;

export default function Navbar() {
  const now = useNow(1000);

  const formattedDate = useMemo(
    () =>
      now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      }),
    [now],
  );

  const formattedTime = useMemo(
    () =>
      now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }),
    [now],
  );

  return (
    <header className={styles.navbar}>
      <nav className={styles.left} aria-label="Primary">
        <a href="#" className={styles.logo} aria-label="Portfolio home">
          <img src={aboutLogo} alt="" className={styles.logoImg} />
        </a>
        <a href="/" className={`${styles.link} ${styles.active}`}>
          My Portfolio
        </a>
        <a href={`mailto:${EMAIL}`} className={styles.link}>
          Contact
        </a>
        <a
          href={RESUME_LINK}
          className={styles.link}
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
      </nav>

      <div className={styles.right}>
        <div className={styles.icons} aria-hidden="true">
          {STATUS_ICONS.map((icon) => (
            <span key={icon.alt} className={styles.icon}>
              <img src={icon.src} alt="" className={styles.iconImg} />
            </span>
          ))}
        </div>
        <time className={styles.datetime} dateTime={now.toISOString()}>
          {formattedDate} {formattedTime}
        </time>
      </div>
    </header>
  );
}
