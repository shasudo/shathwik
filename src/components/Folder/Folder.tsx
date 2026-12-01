import type { ProjectFolderData } from "../../types";
import { useGracefulClose } from "../../hooks/useGracefulClose";
import Safari from "../Safari/Safari";
import folderImg from "../../assets/Dock/19.avif";
import styles from "./Folder.module.css";

type FolderProps = ProjectFolderData;

export default function Folder({ folderName, href, top, left }: FolderProps) {
  const safari = useGracefulClose(false);

  return (
    <>
      <div className={styles.container} style={{ top, left }}>
        <button
          type="button"
          onClick={() => (safari.open ? safari.requestClose() : safari.requestOpen())}
          className={styles.clickable}
          aria-label={`Open project ${folderName}`}
          aria-haspopup="dialog"
        >
          <img src={folderImg} className={styles.img} alt="" loading="lazy" />
          <span className={styles.label}>{folderName}</span>
        </button>
      </div>
      {safari.open && (
        <Safari
          url={href}
          title={folderName}
          isClosing={safari.closing}
          onClose={safari.requestClose}
        />
      )}
    </>
  );
}
