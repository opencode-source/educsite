"use client";

import { useEffect, useState } from "react";

export default function Typewriter({
  text,
  speedMs = 55,
  startDelayMs = 900,
}: {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
}) {
  const [renderedText, setRenderedText] = useState(text);
  const [visibleChars, setVisibleChars] = useState(0);

  if (text !== renderedText) {
    setRenderedText(text);
    setVisibleChars(0);
  }

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const startTimeout = setTimeout(() => {
      let count = 0;
      interval = setInterval(() => {
        count += 1;
        setVisibleChars(count);
        if (count >= text.length) {
          clearInterval(interval);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, [text, speedMs, startDelayMs]);

  return (
    <span>
      {text.slice(0, visibleChars)}
      <span className="typewriter-caret">&nbsp;</span>
    </span>
  );
}
