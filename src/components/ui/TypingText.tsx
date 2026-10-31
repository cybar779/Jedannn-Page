import { useEffect, useState } from "react";

export function TypingText({ prefix, words }: { prefix: string; words: readonly string[] }) {
  const [reduced, setReduced] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced || words.length === 0) return;
    const currentWord = words[wordIndex % words.length] ?? "";
    const finishedTyping = visibleCount >= currentWord.length;
    const finishedDeleting = visibleCount <= 0;
    const delay = finishedTyping && !deleting ? 1250 : deleting ? 38 : 72;
    const timer = window.setTimeout(() => {
      if (!deleting && finishedTyping) setDeleting(true);
      else if (deleting && finishedDeleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else setVisibleCount((count) => count + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deleting, reduced, visibleCount, wordIndex, words]);

  const activeWord = words[wordIndex % words.length] ?? "";
  const shown = reduced ? activeWord : activeWord.slice(0, visibleCount);

  return (
    <p className="typing-text" aria-label={`${prefix}${activeWord}`}>
      <span>{prefix}</span>
      <span className="typing-text__word" aria-hidden="true">
        {shown}
      </span>
      {reduced ? null : <span className="typing-text__cursor" aria-hidden="true" />}
    </p>
  );
}
