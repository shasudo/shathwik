import { useState, useEffect } from "react";

function Typewriter({ text = "", speed = 100, style }) {
  const [displayedText, setDisplayedText] = useState(text.slice(0, 1));

  useEffect(() => {
    if (text.length <= 1) {
      setDisplayedText(text);
      return;
    }
    let index = 0;
    setDisplayedText(text[0]);
    const typing = setInterval(() => {
      index++;
      setDisplayedText((prev) => prev + text[index]);
      if (index === text.length - 1) {
        clearInterval(typing);
      }
    }, speed);

    return () => clearInterval(typing);
  }, [text, speed]);

  if (text.length === 1) return <span style={style}>{text}</span>;

  return <span style={style}>{displayedText}</span>;
}

export default Typewriter;
