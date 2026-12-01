export function getAboutMe() {
  return `Hey, I’m Shathwik, a Computer Science student who’s passionate about tech and science. I’m all about learning fast, solving real problems, and thinking a few steps ahead. I like keeping things simple, practical, and hands-on.`;
}

export function getEmail() {
  return "contact@shathwik.dev";
}

export function getResumeLink() {
  return "https://drive.google.com/file/d/1BgKPtKGOFYgct_JRWPmYVkm0c0INNx1a/view?usp=sharing";
}

export function getDefaultProjectLink() {
  return "https://course-selling-fullstack-application-ekzb.onrender.com/";
}

export function getStickyNoteSkillsProps() {
  return {
    noteColor: "#fef49c",
    tapeRotate: "rotate(-30deg)",
    tapeColor: "#f2c200",
    noteRotate: "rotate(-3deg)",
    positionX: "100px",
    positionY: "50px",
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
}

export function getStickyNoteInterestProps() {
  return {
    noteColor: "#fe9c9c",
    tapeRotate: "rotate(28deg)",
    tapeColor: "#f20000",
    noteRotate: "rotate(3deg)",
    positionX: "80px",
    positionY: "80vw",
    heading: "Interests",
    list: ["Sports", "Science", "IoT"],
  };
}

export function getTypeWriter1Props() {
  return {
    text: "My name is Shathwik...",
    speed: 80,
    style: {
      position: "fixed",
      top: "40%",
      left: "47%",
      transform: "translate(-50%, -50%)",
      fontSize: "5em",
      transformOrigin: "center",
      fontFamily: "monospace",
      fontWeight: "bold",
    },
  };
}

export function getTypeWriter2Props() {
  return {
    text: "I am a <developer/>",
    speed: 100,
    style: {
      position: "fixed",
      top: "50%",
      left: "50%",
      fontSize: "5em",
      transformOrigin: "center",
      fontFamily: "monospace",
      fontWeight: "bold",
    },
  };
}

export function getAboutMeFileProps(fileImg) {
  return {
    text: getAboutMe(),
    positionX: "60vh",
    positionY: "20vw",
    fileName: "aboutme.txt",
    haveHref: false,
    fileImg: fileImg,
  };
}

export function getResumeFileProps(fileImg) {
  return {
    positionX: "65vh",
    positionY: "10vw",
    fileName: "resume.pdf",
    haveHref: true,
    href: getResumeLink(),
    fileImg: fileImg,
  };
}

export function getGitHubFileProps(githubImg) {
  return {
    positionX: "70vh",
    positionY: "30vw",
    fileName: "@shathwik30.git",
    haveHref: true,
    href: "https://github.com/shathwik30",
    fileImg: githubImg,
  };
}

export function getLinkedInFileProps(linkedinImg) {
  return {
    positionX: "64vh",
    positionY: "40vw",
    fileName: "my linkedin",
    haveHref: true,
    href: "https://www.linkedin.com/in/shathwik1/",
    fileImg: linkedinImg,
  };
}

export function getProject1Props() {
  return {
    positionX: "26vh",
    positionY: "55vw",
    folderName: "My Movie List",
    href: "https://my-movie-list-qugl.onrender.com/",
  };
}

export function getProject2Props() {
  return {
    positionX: "30vh",
    positionY: "65vw",
    folderName: "AI Resume Analyzer",
    href: "https://ai-resume-analyzer-frontend-zpf0.onrender.com/",
  };
}

export function getProject3Props() {
  return {
    positionX: "15vh",
    positionY: "60vw",
    folderName: "Course Selling App",
    href: "https://course-selling-fullstack-application-ekzb.onrender.com/",
  };
}

export function getProject4Props() {
  return {
    positionX: "15vh",
    positionY: "70vw",
    folderName: "Banking System",
    href: "https://banking-system-frontend-fbc5.onrender.com",
  };
}
