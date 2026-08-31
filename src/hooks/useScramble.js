import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/<>*";

export function useScramble(finalText) {
  const [display, setDisplay] = useState(finalText);
  const elRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let rafId;
    const run = () => {
      let frame = 0;
      const total = 26;
      const step = () => {
        const p = frame / total;
        setDisplay(
          finalText
            .split("")
            .map((c, i) => {
              if (c === " " || c === "·") return c;
              if (i / finalText.length < p) return c;
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );
        frame++;
        if (frame <= total) rafId = requestAnimationFrame(step);
        else setDisplay(finalText);
      };
      step();
    };

    const timer = setTimeout(run, 500);
    const el = elRef.current;
    if (el) el.addEventListener("pointerenter", run);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      if (el) el.removeEventListener("pointerenter", run);
    };
  }, [finalText, reduced]);

  return [elRef, display];
}
