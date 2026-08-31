import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/* Which element under the pointer maps to which cursor state. Checked in this
   order, so a disabled button reads as blocked rather than hover. */
const BLOCKED = '[disabled], [aria-disabled="true"], [data-cursor="blocked"]';
const TEXT =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
const HOVER = 'a[href], button, [role="button"], summary, select, label, [data-cursor="hover"]';

/* Comet tail: each spark chases the one ahead of it, so the line bunches up
   when the pointer rests and stretches out when it is thrown across a page. */
const SPARKS = 7;

/* Ellipse the little moon travels, measured from the arrow tip. Flattened on
   the y axis so the path reads as an orbit seen edge-on rather than a circle. */
const ORBIT = { cx: 12, cy: 13, rx: 13, ry: 5.5 };

export default function Cursor() {
  const layerRef = useRef(null);
  const cellRef = useRef(null);
  const moonRef = useRef(null);
  const rippleRef = useRef(null);
  const sparksRef = useRef([]);
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const id = (k) => `${k}${uid}`;

  useEffect(() => {
    // A drawn cursor is only worth having for a mouse. Touch has no hover to
    // express, and someone who asked for reduced motion should keep the
    // system pointer rather than trade it for one that eases behind them.
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;

    const layer = layerRef.current;
    const cell = cellRef.current;
    const moon = moonRef.current;
    const sparks = sparksRef.current;
    if (!layer || !cell || !moon) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const tip = { ...target };
    const tail = Array.from({ length: SPARKS }, () => ({ ...target }));
    let angle = 0;
    let raf;
    let onScreen = false;

    document.documentElement.classList.add("cursor-hidden");

    const place = (x, y) => {
      tip.x = x;
      tip.y = y;
      // Without this the tail would whip across the viewport as a straight
      // line the first time the pointer appears, or after re-entering.
      for (const p of tail) {
        p.x = x;
        p.y = y;
      }
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!onScreen) {
        onScreen = true;
        place(e.clientX, e.clientY);
        layer.dataset.ready = "true";
      }
    };

    const onLeave = () => {
      onScreen = false;
      delete layer.dataset.ready;
    };

    const onOver = (e) => {
      const el = e.target;
      if (!(el instanceof Element)) return;
      const state = el.closest(BLOCKED)
        ? "blocked"
        : el.closest(TEXT)
        ? "text"
        : el.closest(HOVER)
        ? "hover"
        : null;
      if (state) cell.dataset.state = state;
      else delete cell.dataset.state;
    };

    const onDown = () => {
      cell.dataset.down = "true";
      // Retrigger the ripple keyframes on every press, including rapid ones.
      const ripple = rippleRef.current;
      ripple.classList.remove("is-firing");
      void ripple.offsetWidth;
      ripple.classList.add("is-firing");
    };

    const onUp = () => delete cell.dataset.down;

    const loop = () => {
      tip.x += (target.x - tip.x) * 0.42;
      tip.y += (target.y - tip.y) * 0.42;
      cell.style.transform = `translate3d(${tip.x}px,${tip.y}px,0)`;

      let px = tip.x;
      let py = tip.y;
      for (let i = 0; i < tail.length; i++) {
        const p = tail[i];
        p.x += (px - p.x) * 0.34;
        p.y += (py - p.y) * 0.34;
        sparks[i].style.transform = `translate3d(${p.x}px,${p.y}px,0) translate(-50%,-50%)`;
        px = p.x;
        py = p.y;
      }

      angle += 0.028;
      // Driven through cx/cy rather than a transform: percentage offsets on an
      // SVG shape resolve against the viewBox, not the shape's own box.
      moon.setAttribute("cx", (ORBIT.cx + Math.cos(angle) * ORBIT.rx).toFixed(2));
      moon.setAttribute("cy", (ORBIT.cy + Math.sin(angle) * ORBIT.ry).toFixed(2));
      // The far half of the orbit passes behind the arrow; dimming and
      // shrinking there is what sells the flat ellipse as depth.
      const depth = 0.5 + 0.5 * Math.sin(angle);
      moon.setAttribute("r", (2.35 + depth * 0.95).toFixed(2));
      moon.style.opacity = (0.45 + depth * 0.55).toFixed(3);

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("cursor-hidden");
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div ref={layerRef} className="cursor-layer" aria-hidden="true">
      {Array.from({ length: SPARKS }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            sparksRef.current[i] = el;
          }}
          className="cursor-spark"
          style={{
            width: `${6 - i * 0.6}px`,
            height: `${6 - i * 0.6}px`,
            opacity: 0.5 - i * 0.055,
          }}
        />
      ))}

      <div ref={cellRef} className="cursor-cell">
        <span className="cursor-ring" />
        <span ref={rippleRef} className="cursor-ripple">
          <i />
          <i />
        </span>
        <span className="cursor-beam" />
        <span className="cursor-deny" />

        <svg className="cursor-arrow" viewBox="0 0 30 30" width="30" height="30">
          <defs>
            {/* Literal stops: var() is not dependable inside SVG presentation
                attributes, so these mirror --color-plasma / --color-nova. */}
            <linearGradient id={id("edge")} x1="6%" y1="0%" x2="86%" y2="96%">
              <stop offset="0%" stopColor="#dff6ff" />
              <stop offset="26%" stopColor="#6fe3f2" />
              <stop offset="72%" stopColor="#a98bff" />
              <stop offset="100%" stopColor="#c9a7ff" />
            </linearGradient>

            <radialGradient id={id("moon")} cx="32%" cy="26%" r="78%">
              <stop offset="0%" stopColor="#bfefff" />
              <stop offset="42%" stopColor="#4fb8e8" />
              <stop offset="100%" stopColor="#123a6b" />
            </radialGradient>
          </defs>

          <ellipse
            className="cursor-orbit"
            cx={ORBIT.cx}
            cy={ORBIT.cy}
            rx={ORBIT.rx}
            ry={ORBIT.ry}
          />

          <path
            className="cursor-blade"
            d="M2.2 1.8 L21.5 14.2 L12.4 15.6 L8.1 24.2 Z"
            stroke={`url(#${id("edge")})`}
          />

          <circle ref={moonRef} className="cursor-moon" r="3.1" fill={`url(#${id("moon")})`} />
        </svg>
      </div>
    </div>
  );
}
