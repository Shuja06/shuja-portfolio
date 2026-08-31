import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function CountUp({ target, decimals = 0, start }) {
  const [value, setValue] = useState(0);
  const done = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!start || done.current) return;
    done.current = true;
    if (reduced) {
      setValue(target);
      return;
    }
    const dur = 1200;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, reduced]);

  return <span>{value.toFixed(decimals)}</span>;
}
