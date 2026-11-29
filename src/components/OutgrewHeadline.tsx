"use client";

import { useEffect, useState } from "react";

const WORDS = [
  "spreadsheet",
  "old website",
  "outdated logo",
  "technology being used",
] as const;

const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 2200;

export default function OutgrewHeadline() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIndex];
    const delay = deleting ? DELETE_MS : text === word ? HOLD_MS : TYPE_MS;

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % WORDS.length);
        return;
      }
      setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return (
    <strong className="bold-text">
      Your business outgrew the{" "}
      <span className="outgrew-word" aria-hidden="true">
        {text}
      </span>
      <span className="u-sr-only">{WORDS[wordIndex]}</span>.
    </strong>
  );
}
