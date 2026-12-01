import type {
  DesktopFileData,
  ProjectFolderData,
  StickyNoteData,
} from "./types";
import fileImg from "./assets/Finder/blankFile.avif";
import githubImg from "./assets/Finder/github.svg";
import linkedinImg from "./assets/Finder/linkedin.png";

export const ABOUT_ME =
  "Hey, I’m Shathwik, a Computer Science student who’s passionate about tech and science. I’m all about learning fast, solving real problems, and thinking a few steps ahead. I like keeping things simple, practical, and hands-on.";

export const EMAIL = "contact@shathwik.dev";

export const RESUME_LINK =
  "https://drive.google.com/file/d/1BgKPtKGOFYgct_JRWPmYVkm0c0INNx1a/view?usp=sharing";

export const DEFAULT_PROJECT_LINK =
  "https://course-selling-fullstack-application-ekzb.onrender.com/";

export const HERO_LINES: readonly { text: string; speed: number }[] = [
  { text: "My name is Shathwik...", speed: 80 },
  { text: "I am a <developer/>", speed: 100 },
] as const;

export const SKILLS_NOTE: StickyNoteData = {
  noteColor: "#fef49c",
  tapeRotate: "rotate(-30deg)",
  tapeColor: "#f2c200",
  noteRotate: "rotate(-3deg)",
  positionX: "96px",
  positionY: "28px",
  heading: "Skills",
  list: [
    "Python",
    "C & C++",
    "MERN Stack",
    "Langchain & Langraph",
    "Springboot",
    "Linux",
  ],
};

export const INTERESTS_NOTE: StickyNoteData = {
  noteColor: "#fe9c9c",
  tapeRotate: "rotate(28deg)",
  tapeColor: "#f20000",
  noteRotate: "rotate(3deg)",
  positionX: "96px",
  positionY: "calc(100vw - 300px)",
  heading: "Interests",
  list: ["Sports", "Science", "IoT"],
};

export const DESKTOP_FILES: readonly DesktopFileData[] = [
  {
    fileName: "aboutme.txt",
    fileImg,
    text: ABOUT_ME,
    top: "62vh",
    left: "8vw",
  },
  {
    fileName: "resume.pdf",
    fileImg,
    href: RESUME_LINK,
    top: "64vh",
    left: "18vw",
  },
  {
    fileName: "@shathwik30.git",
    fileImg: githubImg,
    href: "https://github.com/shathwik30",
    top: "66vh",
    left: "28vw",
  },
  {
    fileName: "my linkedin",
    fileImg: linkedinImg,
    href: "https://www.linkedin.com/in/shathwik1/",
    top: "63vh",
    left: "38vw",
  },
];

export const PROJECT_FOLDERS: readonly ProjectFolderData[] = [
  {
    folderName: "My Movie List",
    href: "https://my-movie-list-qugl.onrender.com/",
    top: "46vh",
    left: "84vw",
  },
  {
    folderName: "AI Resume Analyzer",
    href: "https://ai-resume-analyzer-frontend-zpf0.onrender.com/",
    top: "62vh",
    left: "84vw",
  },
  {
    folderName: "Course Selling App",
    href: "https://course-selling-fullstack-application-ekzb.onrender.com/",
    top: "14vh",
    left: "84vw",
  },
  {
    folderName: "Banking System",
    href: "https://banking-system-frontend-fbc5.onrender.com/",
    top: "30vh",
    left: "84vw",
  },
];

export const SPOTIFY_EMBED_URL =
  "https://open.spotify.com/embed/playlist/37i9dQZF1E8OwL0D37eAa4?utm_source=generator";
