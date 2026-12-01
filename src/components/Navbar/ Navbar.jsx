import aboutLogo from "../../assets/Navbar/image.png";
import batteryLogo from "../../assets/Navbar/battery.png";
import wifiLogo from "../../assets/Navbar/wifi.png";
import searchLogo from "../../assets/Navbar/search.png";
import headphonesLogo from "../../assets/Navbar/headphones.png";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { getEmail, getResumeLink } from "../../config";

function Navbar() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = dateTime.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const formattedTime = dateTime.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div className={styles.navbar}>
      <div className={styles.navbar__left}>
        <a href="#" className={styles.navbar__logo}>
          <img src={aboutLogo} className={styles["navbar__logo-img"]} />
        </a>
        <a
          href="/"
          className={styles.navbar__link}
          style={{ color: "black", fontWeight: "bold" }}
        >
          My Portfolio
        </a>
        <a href={`mailto:${getEmail()}`} className={styles.navbar__link}>
          Contact
        </a>
        <a
          href={getResumeLink()}
          className={styles.navbar__link}
          target="_blank"
        >
          Resume
        </a>
      </div>

      <div className={styles.navbar__right}>
        <div className={styles.navbar__icons}>
          <a href="#" className={styles.icon}>
            <img src={batteryLogo} className={styles.icon__img} />
          </a>
          <a href="#" className={styles.icon}>
            <img src={wifiLogo} className={styles.icon__img} />
          </a>
          <a href="#" className={styles.icon}>
            <img src={searchLogo} className={styles.icon__img} />
          </a>
          <a href="#" className={styles.icon}>
            <img src={headphonesLogo} className={styles.icon__img} />
          </a>
        </div>
        <div className={styles.datetime__date}>{formattedDate}</div>
        <div className={styles.datetime__time}>{formattedTime}</div>
      </div>
    </div>
  );
}

export default Navbar;
