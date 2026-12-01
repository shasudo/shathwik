import { memo } from "react";
import { useIsMobile } from "./hooks/useIsMobile";
import Mobile from "./components/Mobile/Mobile";
import Dock from "./components/Dock/Dock";
import StickyNote from "./components/StickyNote/StickyNote";
import Typewriter from "./components/TypeWriter/Typewriter";
import Navbar from "./components/Navbar/Navbar";
import File from "./components/File/File";
import Folder from "./components/Folder/Folder";
import { DESKTOP_FILES, HERO_LINES, INTERESTS_NOTE, PROJECT_FOLDERS, SKILLS_NOTE } from "./content";
import styles from "./App.module.css";

function App() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <Mobile />;
  }

  return (
    <div className={styles.desktop}>
      <Navbar />
      <main className={styles.stage} aria-label="Desktop">
        <div className={styles.hero}>
          {HERO_LINES.map((line) => (
            <Typewriter
              key={line.text}
              text={line.text}
              speed={line.speed}
              className={styles.heroLine}
            />
          ))}
        </div>
        <StickyNote {...SKILLS_NOTE} />
        <StickyNote {...INTERESTS_NOTE} />
        {DESKTOP_FILES.map((file) => (
          <File key={file.fileName} {...file} />
        ))}
        {PROJECT_FOLDERS.map((project) => (
          <Folder key={project.folderName} {...project} />
        ))}
      </main>
      <Dock />
    </div>
  );
}

export default memo(App);
