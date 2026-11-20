import { useEffect, useState } from "react";

const GLYPHS = "▓▒░#$%&@*+=<>/{}[]01ΣΔΩλψ§¥ж";

function scramble(text: string, revealed: number) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (i < revealed || /\s/.test(ch)) out += ch;
    else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }
  return out;
}

/** Visual effect only: the real decryption happens on the server before this runs. */
export function CipherReveal({
  text,
  play = true,
  className,
  onDone,
}: {
  text: string;
  play?: boolean;
  className?: string;
  onDone?: () => void;
}) {
  const [shown, setShown] = useState(() => scramble(text, 0));

  useEffect(() => {
    if (!play) {
      setShown(scramble(text, 0));
      return;
    }
    const duration = Math.min(2600, Math.max(900, text.length * 18));
    const start = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      if (t - last > 40 || p === 1) {
        last = t;
        setShown(scramble(text, Math.floor(p * text.length)));
      }
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, play]);

  return (
    <p className={className} aria-live="polite">
      {shown}
    </p>
  );
}
