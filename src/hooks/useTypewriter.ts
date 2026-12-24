import { useEffect, useState } from "react";

type TypewriterOptions = {
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
};

/**
 * Cycles through words with a typewriter effect. When the visitor prefers
 * reduced motion, the first word is shown as static text instead.
 */
export function useTypewriter(
  words: string[],
  { typeSpeed = 70, deleteSpeed = 40, pause = 1700 }: TypewriterOptions = {},
) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches || words.length === 0) {
      setText(words[0] ?? "");
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const word = words[wordIndex] ?? "";

      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));
        if (charIndex >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, pause);
          return;
        }
        timer = window.setTimeout(tick, typeSpeed);
        return;
      }

      charIndex -= 1;
      setText(word.slice(0, charIndex));
      if (charIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = window.setTimeout(tick, typeSpeed * 2);
        return;
      }
      timer = window.setTimeout(tick, deleteSpeed);
    };

    setText("");
    timer = window.setTimeout(tick, typeSpeed);

    return () => window.clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed, pause]);

  return text;
}
