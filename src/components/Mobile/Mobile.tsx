import { useMemo, useState } from "react";
import { useNow } from "../../hooks/useNow";
import {
  ABOUT_ME,
  DEFAULT_PROJECT_LINK,
  EMAIL,
  INTERESTS_NOTE,
  PROJECT_FOLDERS,
  RESUME_LINK,
  SKILLS_NOTE,
} from "../../content";
import aboutImg from "../../assets/Finder/aboutimage.png";
import fileImg from "../../assets/Finder/blankFile.avif";
import folderImg from "../../assets/Finder/folderimage.png";
import githubImg from "../../assets/Finder/github.svg";
import linkedinImg from "../../assets/Finder/linkedin.png";
import safariImg from "../../assets/Finder/safariimage.png";
import styles from "./Mobile.module.css";

type Sheet =
  | { kind: "text"; title: string; body: string }
  | { kind: "list"; title: string; items: readonly string[] }
  | { kind: "web"; title: string; url: string };

interface GridApp {
  id: string;
  label: string;
  icon: string;
  sheet?: Sheet;
  href?: string;
}

export default function Mobile() {
  const now = useNow(1000);
  const [activeId, setActiveId] = useState<string | null>(null);

  const time = useMemo(
    () =>
      now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
      }),
    [now],
  );

  const apps = useMemo<GridApp[]>(
    () => [
      { id: "about", label: "About", icon: aboutImg, sheet: { kind: "text", title: "aboutme.txt", body: ABOUT_ME } },
      { id: "skills", label: "Skills", icon: fileImg, sheet: { kind: "list", title: "Skills", items: SKILLS_NOTE.list } },
      { id: "interests", label: "Interests", icon: fileImg, sheet: { kind: "list", title: "Interests", items: INTERESTS_NOTE.list } },
      { id: "featured", label: "Featured", icon: safariImg, sheet: { kind: "web", title: "Featured Project", url: DEFAULT_PROJECT_LINK } },
      ...PROJECT_FOLDERS.map((project) => ({
        id: project.folderName,
        label: project.folderName,
        icon: folderImg,
        sheet: { kind: "web", title: project.folderName, url: project.href } as const,
      })),
      { id: "resume", label: "Resume", icon: fileImg, href: RESUME_LINK },
      { id: "github", label: "GitHub", icon: githubImg, href: "https://github.com/shathwik30" },
      { id: "linkedin", label: "LinkedIn", icon: linkedinImg, href: "https://www.linkedin.com/in/shathwik1/" },
    ],
    [],
  );

  const dockApps = useMemo<GridApp[]>(
    () => [
      { id: "featured", label: "Safari", icon: safariImg, sheet: { kind: "web", title: "Featured Project", url: DEFAULT_PROJECT_LINK } },
      { id: "about", label: "About", icon: aboutImg, sheet: { kind: "text", title: "aboutme.txt", body: ABOUT_ME } },
      { id: "github", label: "GitHub", icon: githubImg, href: "https://github.com/shathwik30" },
      { id: "contact", label: "Mail", icon: fileImg, href: `mailto:${EMAIL}` },
    ],
    [],
  );

  const active = apps.concat(dockApps).find((app) => app.id === activeId && app.sheet)?.sheet as Sheet | undefined;
  const activeTitle = apps.concat(dockApps).find((app) => app.id === activeId)?.label ?? "";

  const openApp = (app: GridApp) => {
    if (app.href) {
      window.open(app.href, "_blank", "noreferrer");
      return;
    }
    setActiveId(app.id);
  };

  return (
    <div className={styles.phone}>
      <div className={styles.statusbar}>
        <span className={styles.clock}>{time}</span>
        <div className={styles.notch} aria-hidden="true" />
        <div className={styles.statusIcons} aria-hidden="true">
          <span className={styles.signal}>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className={styles.wifi}>Wi-Fi</span>
          <span className={styles.battery}>
            <span className={styles.level} />
          </span>
        </div>
      </div>

      <main className={styles.home} aria-label="Home screen">
        <div className={styles.greeting}>
          <p className={styles.hello}>My name is Shathwik...</p>
          <p className={styles.role}>I am a &lt;developer/&gt;</p>
        </div>

        <div className={styles.grid}>
          {apps.map((app) => (
            <button key={`${app.id}-${app.label}`} type="button" className={styles.app} onClick={() => openApp(app)}>
              <span className={styles.iconWrap}>
                <img src={app.icon} alt="" className={styles.icon} draggable={false} />
              </span>
              <span className={styles.name}>{app.label}</span>
            </button>
          ))}
        </div>

        <div className={styles.dock}>
          {dockApps.map((app) => (
            <button key={`dock-${app.id}-${app.label}`} type="button" className={styles.app} onClick={() => openApp(app)} aria-label={`Open ${app.label}`}>
              <span className={styles.iconWrap}>
                <img src={app.icon} alt="" className={styles.icon} draggable={false} />
              </span>
            </button>
          ))}
        </div>
        <div className={styles.homeBar} aria-hidden="true" />
      </main>

      {active && (
        <section className={styles.sheet} role="dialog" aria-label={active.title || activeTitle}>
          <div className={styles.sheetHeader}>
            <button type="button" className={styles.back} onClick={() => setActiveId(null)} aria-label="Back to home screen">
              ‹ Home
            </button>
            <h2 className={styles.sheetTitle}>{active.title || activeTitle}</h2>
            {active.kind === "web" ? (
              <a className={styles.open} href={active.url} target="_blank" rel="noreferrer">
                Open ↗
              </a>
            ) : (
              <span className={styles.openPlaceholder} aria-hidden="true" />
            )}
          </div>
          <div className={styles.sheetBody}>
            {active.kind === "text" && <p className={styles.text}>{active.body}</p>}
            {active.kind === "list" && (
              <ul className={styles.items}>
                {active.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {active.kind === "web" && (
              <iframe src={active.url} title={active.title} className={styles.frame} loading="lazy" allow="fullscreen" />
            )}
          </div>
        </section>
      )}
    </div>
  );
}
