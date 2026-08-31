import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useMagnetic() {
  const elRef = useRef(null);
  const arrowRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = elRef.current;
    if (!el || reduced) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = "translate(" + (dx * 7).toFixed(1) + "px," + (dy * 5).toFixed(1) + "px)";
      if (arrowRef.current) arrowRef.current.style.transform = "translateX(5px)";
    };
    const onLeave = () => {
      el.style.transform = "translate(0,0)";
      if (arrowRef.current) arrowRef.current.style.transform = "translateX(0)";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return { elRef, arrowRef };
}
