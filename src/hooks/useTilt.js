import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useTilt() {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const arrowRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const card = cardRef.current;
    if (!card || reduced) return;

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const glow = glowRef.current;
      if (glow) {
        glow.style.opacity = "1";
        glow.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        glow.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      }
      card.style.transform =
        "perspective(1100px) rotateX(" + ((0.5 - py) * 1.6).toFixed(2) + "deg) rotateY(" +
        ((px - 0.5) * 2.2).toFixed(2) + "deg) translateZ(0)";
      if (arrowRef.current) arrowRef.current.style.transform = "translateX(6px)";
    };
    const onLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = "0";
      card.style.transform = "none";
      if (arrowRef.current) arrowRef.current.style.transform = "translateX(0)";
    };

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return { cardRef, glowRef, arrowRef };
}
