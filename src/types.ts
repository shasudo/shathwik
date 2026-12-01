import type { CSSProperties } from "react";

export interface TypewriterProps {
  text: string;
  speed?: number;
  style?: CSSProperties;
  className?: string;
}

export interface StickyNoteData {
  noteColor: string;
  tapeRotate: string;
  tapeColor: string;
  noteRotate: string;
  positionX: string;
  positionY: string;
  heading: string;
  list: readonly string[];
}

export interface DesktopFileData {
  fileName: string;
  fileImg: string;
  href?: string;
  text?: string;
  top: string;
  left: string;
}

export interface ProjectFolderData {
  folderName: string;
  href: string;
  top: string;
  left: string;
}

export interface WindowControls {
  isClosing: boolean;
  onClose: () => void;
}
