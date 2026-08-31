import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useParallax(factor) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      if (window.scrollY >= window.innerHeight) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.transform =
        "translate3d(" + (nx * factor * 0.35).toFixed(2) + "px," + (ny * factor * 0.28).toFixed(2) + "px,0)";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [factor, reduced]);

  return ref;
}
