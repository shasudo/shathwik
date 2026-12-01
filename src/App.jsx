import Dock from "./components/Dock/Dock";
import StickyNote from "./components/StickyNote/StickyNote";
import Typewriter from "./components/TypeWriter/TypeWriter";
import Navbar from "./components/Navbar/ Navbar";
import File from "./components/File/File";
import Folder from "./components/Folder/Folder";
import fileImg from "./assets/Finder/blankFile.avif";
import githubImg from "./assets/Finder/github.svg";
import linkedinImg from "./assets/Finder/linkedin.png";
import {
  getAboutMeFileProps,
  getProject1Props,
  getProject2Props,
  getProject3Props,
  getProject4Props,
  getGitHubFileProps,
  getLinkedInFileProps,
  getResumeFileProps,
  getStickyNoteInterestProps,
  getStickyNoteSkillsProps,
  getTypeWriter1Props,
  getTypeWriter2Props,
} from "./config";

function App() {
  return (
    <>
      <Navbar />
      <StickyNote {...getStickyNoteSkillsProps()} />
      <StickyNote {...getStickyNoteInterestProps()} />
      <Typewriter {...getTypeWriter1Props()} />
      <Typewriter {...getTypeWriter2Props()} />
      <Dock />
      <File {...getAboutMeFileProps(fileImg)} />
      <File {...getResumeFileProps(fileImg)} />
      <File {...getGitHubFileProps(githubImg)} />
      <File {...getLinkedInFileProps(linkedinImg)} />
      <Folder {...getProject1Props()} />
      <Folder {...getProject2Props()} />
      <Folder {...getProject3Props()} />
      <Folder {...getProject4Props()} />
    </>
  );
}

export default App;
