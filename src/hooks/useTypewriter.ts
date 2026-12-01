import { useEffect, useState } from "react";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Types `text` one character at a time. Fast path for short strings and
 * reduced-motion users; single timeout chain with full cleanup.
 * All state updates happen inside timeout callbacks so the effect body
 * itself never triggers a synchronous cascading render.
 */
export function useTypewriter(text: string, speed = 100): string {
  const [output, setOutput] = useState(() =>
    text.length <= 1 || prefersReducedMotion() ? text : text.slice(0, 1),
  );

  useEffect(() => {
    const timers: number[] = [];
    const later = (fn: () => void, ms: number): void => {
      timers.push(window.setTimeout(fn, ms));
    };

    if (text.length <= 1 || prefersReducedMotion()) {
      later(() => setOutput(text), 0);
      return () => {
        timers.forEach((timer) => window.clearTimeout(timer));
      };
    }

    let index = 0;
    later(() => setOutput(text.slice(0, 1)), 0);

    const tick = (): void => {
      index += 1;
      if (index >= text.length) return;
      setOutput(text.slice(0, index + 1));
      if (index < text.length - 1) {
        later(tick, speed);
      }
    };
    later(tick, speed);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [text, speed]);

  return output;
}
