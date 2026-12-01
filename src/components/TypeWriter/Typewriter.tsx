import type { TypewriterProps } from "../../types";
import { useTypewriter } from "../../hooks/useTypewriter";

export default function Typewriter({ text, speed = 100, style, className }: TypewriterProps) {
  const output = useTypewriter(text, speed);

  return (
    <span style={style} className={className} aria-label={text}>
      {output}
      <span aria-hidden="true">▍</span>
    </span>
  );
}
